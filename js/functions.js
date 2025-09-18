
const initialStateObj = {
    pending: 'Pendiente',
    in_transit: 'En tránsito',
    delivered: 'Entregado',
};

const allGuidesData = new Set();
const existentGuides = new Set();
let guideDuplicated = {};

const myForm = document.querySelector(".form");
const myTable = document.querySelector(".guide_data");
const refreshData = document.querySelector(".container__list_guides_btn");

let generalStatePanel = {
    activeTotalGuides: 0,
    transitGuides: 0,
    deliveredGuides: 0,
};

myForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Clean previous messages
    document.querySelectorAll('.form__error').forEach( err => err.textContent = '');

    const guideNumber = document.getElementById("guide-number").value.trim();
    const origin = document.getElementById("origin").value.trim();
    const destination = document.getElementById("destination").value.trim();
    const recipient = document.getElementById("recipient").value.trim();
    const date = document.getElementById("date").value;
    const initialState = initialStateObj[document.getElementById("initialState").value];

    const guideDataObj = {
        guideNumber,
        origin,
        destination,
        recipient,
        date,
        initialState
    };

    const isValid = validations(guideDataObj);
    if ( !isValid ) return;

    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${guideNumber}</td>
        <td>${recipient}</td>
        <td class='initial__state__cell'>${initialState}</td>
        <td>${origin}</td>
        <td>${destination}</td>
        <td class='date__cell'>${date}</td>
        <td><span class='edit-btn'>✏️</span></td>
    `;
    myTable.append(row);

    existentGuides.add(guideNumber);
    myGeneralStatePanel(guideDataObj);
    
    myForm.reset();
});

// Edit the General State Panel
const myGeneralStatePanel = (guideDataObj) => {
    generalStatePanel.activeTotalGuides += 1;
    if( guideDataObj.initialState === 'En tránsito' ) generalStatePanel.transitGuides += 1;
    if( guideDataObj.initialState === 'Entregado' ) generalStatePanel.deliveredGuides += 1;

    document.getElementById("active__total__guides").textContent = generalStatePanel.activeTotalGuides;
    document.getElementById("transit__guides").textContent = generalStatePanel.transitGuides;
    document.getElementById("delivered__guides").textContent = generalStatePanel.deliveredGuides;

    allGuidesData.add( guideDataObj );
    const guidesData = [...allGuidesData];

    if( JSON.parse(localStorage.getItem("allGuidesData")) ) {
        console.log(JSON.parse(localStorage.getItem("allGuidesData")));
        console.log(allGuidesData)
        // guidesData = [...JSON.parse(localStorage.getItem("allGuidesData")), ...allGuidesData];
    } else {
        console.log('VACIO SIN allGuidesData')
        // guidesData = [...allGuidesData];
    }
    localStorage.setItem("allGuidesData", JSON.stringify(guidesData));
    localStorage.setItem("myGeneralStatePanel", JSON.stringify(generalStatePanel));
};


refreshData.addEventListener("click", () => {
    guidesData = JSON.parse(localStorage.getItem("allGuidesData"));
    const allGuidesData = new Set(guidesData);

    console.log(allGuidesData)
    if(allGuidesData.size <= 0) return;
    
    while (myTable.rows.length > 1) {
        myTable.deleteRow(1);
    }

    const newInitialState = localStorage.getItem("initialState");
 
    allGuidesData.forEach( data => {
        const initialState = newInitialState ? newInitialState : data.initialState;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${data.guideNumber}</td>
            <td>${data.recipient}</td>
            <td class="initial__state__cell">${initialState}</td>
            <td>${data.origin}</td>
            <td>${data.destination}</td>
            <td class='date__cell'>${data.date}</td>
            <td><span class='edit-btn'>✏️</span></td>
        `;

        myTable.append(row);
    });

    console.log(JSON.parse(localStorage.getItem("myGeneralStatePanel")));
    generalStatePanel = JSON.parse(localStorage.getItem("myGeneralStatePanel"));
    
    if( generalStatePanel ) {
        document.getElementById("active__total__guides").textContent = generalStatePanel.activeTotalGuides;
        document.getElementById("transit__guides").textContent = generalStatePanel.transitGuides;
        document.getElementById("delivered__guides").textContent = generalStatePanel.deliveredGuides;
    }
});

myTable.addEventListener('click', (e) => {
    if( e.target.classList.contains('edit-btn') ) {
        const row = e.target.closest('tr');
        const date = row.querySelector('.date__cell');
        const initialState = row.querySelector('.initial__state__cell');
        const currentState = initialState.textContent;

        console.log(currentState)

        const select = document.createElement('select');
        select.innerHTML = `
            <option value="pending">Pendiente</option>
            <option value="in_transit">En tránsito</option>
            <option value="delivered">Entregado</option>
        `;
        select.value = currentState;
        select.classList.add("form__selector__options");
        select.setAttribute("id", "initialState");
        select.setAttribute("name", "initialState");

        initialState.textContent = '';
        initialState.append(select);
        select.focus();

        select.addEventListener('blur', () => {
            initialState.textContent = initialStateObj[select.value];

            if( currentState === 'Pendiente' ) {
                if(initialStateObj[select.value] === 'Pendiente') return;

                if(initialStateObj[select.value] === 'En tránsito') {
                    generalStatePanel.transitGuides += 1;
                    document.getElementById("transit__guides").textContent = generalStatePanel.transitGuides;
                }

                if(initialStateObj[select.value] === 'Entregado') {
                    generalStatePanel.deliveredGuides += 1;
                    document.getElementById("delivered__guides").textContent = generalStatePanel.deliveredGuides;
                }
            }

            if( currentState === 'En tránsito' ) {
                if(initialStateObj[select.value] === 'En tránsito') return;

                if(initialStateObj[select.value] === 'Pendiente') {
                    generalStatePanel.transitGuides -= 1;
                    document.getElementById("transit__guides").textContent = generalStatePanel.transitGuides;
                }

                if(initialStateObj[select.value] === 'Entregado') {
                    generalStatePanel.transitGuides -= 1;
                    generalStatePanel.deliveredGuides += 1;

                    document.getElementById("transit__guides").textContent = generalStatePanel.transitGuides;
                    document.getElementById("delivered__guides").textContent = generalStatePanel.deliveredGuides;
                }
            }

            if( currentState === 'Entregado' ) {
                if(initialStateObj[select.value] === 'Entregado') return;

                if(initialStateObj[select.value] === 'Pendiente') {
                    generalStatePanel.deliveredGuides -= 1;
                    document.getElementById("delivered__guides").textContent = generalStatePanel.deliveredGuides;
                }

                if(initialStateObj[select.value] === 'En tránsito') {
                    generalStatePanel.transitGuides += 1;
                    generalStatePanel.deliveredGuides -= 1;

                    document.getElementById("transit__guides").textContent = generalStatePanel.transitGuides;
                    document.getElementById("delivered__guides").textContent = generalStatePanel.deliveredGuides;
                }
            }

            date.textContent = '';
            date.append(new Date().toISOString().substring(0, 10));

            localStorage.removeItem("myGeneralStatePanel");
            localStorage.setItem("myGeneralStatePanel", JSON.stringify(generalStatePanel));
            localStorage.setItem("initialState", initialStateObj[select.value]);
        });

        select.addEventListener('keydown', (e) => {
            if( e.key === 'Enter' ) {
                e.preventDefault();
                select.blur()
            }
        });
    }
});

const validations = (guideData) => {
    let isValid = true;

    if (!guideData.guideNumber) {
        document.getElementById('error-guide').textContent = 'La guia es obligatoria.';
        isValid = false;
    } else if (guideData.guideNumber.length < 2) {
        document.getElementById('error-guide').textContent = 'La guia debe tener al menos 2 caracteres.';
        isValid = false;
    } else if( existentGuides.has(guideData.guideNumber)) {
        document.getElementById('error-guide').textContent = 'Esta guia ya existe 1.';
        isValid = false;
    } else if ( guideDuplicated ) {
        if( Object.keys(guideDuplicated).length  ) {
            document.getElementById('error-guide').textContent = 'Esta guia ya existe 2.';
            isValid = false;
        }
    }

    if (!guideData.origin) {
        document.getElementById('error-origin').textContent = 'El origen es obligatorio.';
        isValid = false;
    } else if (guideData.origin.length < 2) {
        document.getElementById('error-origin').textContent = 'El origen debe tener al menos 2 caracteres.';
        isValid = false;
    }

    if (!guideData.destination) {
        document.getElementById('error-destination').textContent = 'El destino es obligatorio.';
        isValid = false;
    } else if (guideData.destination.length < 2) {
        document.getElementById('error-destination').textContent = 'El destino debe tener al menos 2 caracteres.';
        isValid = false;
    }

    if (!guideData.recipient) {
        document.getElementById('error-recipient').textContent = 'El destinatario es obligatorio.';
        isValid = false;
    } else if (guideData.recipient.length < 2) {
        document.getElementById('error-recipient').textContent = 'El destinatario debe tener al menos 2 caracteres.';
        isValid = false;
    }

    return isValid;
};
