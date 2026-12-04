import { useState } from "react";
import {useDispatch, useSelector} from "react-redux";
import type { RootState } from "../../redux/store.ts";
import {
  addGuide,
  updateGuideNumber,
  updateGuideStatus,
  updateOrigin,
  updateDestination,
  updateRecipient,
  updateDate,
  type Guide
} from "../../redux/slices/guidesSlice.ts";

const Home = () => {

  const initialStateObj = {
    pending: 'Pendiente',
    in_transit: 'En tránsito',
    delivered: 'Entregado',
  };

  const dispatch = useDispatch();
  const guides = useSelector((state: RootState) => state.guides.guides);
  const guideOrigin = useSelector((state: RootState) => state.guides.origin);
  const guideDestination = useSelector((state: RootState) => state.guides.destination);
  const guideDate = useSelector((state: RootState) => state.guides.date);
  const [editingGuideNumber, setEditingGuideNumber] = useState<string | number | null>(null);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);

    const guideNumber = formData.get('guideNumber');
    const origin = formData.get('origin');
    const destination = formData.get('destination');
    const recipient = formData.get('recipient');
    const date = formData.get('date');
    const initialState = initialStateObj[formData.get('initialState') as keyof typeof initialStateObj];
    
    if (guideNumber && origin && destination && recipient && date && initialState) {
      dispatch(updateOrigin(String(origin)));
      dispatch(updateDestination(String(destination)));
      dispatch(updateRecipient(String(recipient)));
      dispatch(updateDate(String(date)));
      dispatch(updateGuideNumber(guideNumber));

      const guide = {
        guideNumber: String(guideNumber),
        origin: String(origin),
        destination: String(destination),
        recipient: String(recipient),
        date: String(date),
        status: initialState
      };

      dispatch(addGuide(guide));
    }

    // Clear the form
    (e.target as HTMLFormElement).reset();
  }

  return (
    <main>
      {/*** Formulario Envio ***/}
      <form className="form" onSubmit={handleSubmit}>
        <ul className="form__items">
          <div>
            <li>
              <input
                type="number"
                id="guide-number"
                name="guideNumber"
                placeholder="Número de guía"
              />
            </li>
            <div id="error-guide" className="form__error" />
          </div>

          <div>
            <li>
              <input type="text" 
                id="origin" 
                name="origin" 
                placeholder="Origen" 
              />
            </li>
            <div id="error-origin" className="form__error" />
          </div>

          <div>
            <li>
              <input
                type="text"
                id="destination"
                name="destination"
                placeholder="Destino"
              />
            </li>
            <div id="error-destination" className="form__error" />
          </div>

          <div>
            <li>
              <input
                type="text"
                id="recipient"
                name="recipient"
                placeholder="Destinatario"
              />
            </li>
            <div id="error-recipient" className="form__error" />
          </div>

          <div>
            <li>
              <input type="date" id="date" name="date" placeholder="Fecha de creación" />
            </li>
            <div id="error-date" className="form__error" />
          </div>

          <div>
            <li className="form__selector">
              <label htmlFor="initialState" className="form__selector__label">
                Estado inicial
              </label>
              <select
                name="initialState"
                id="initialState"
                className="form__selector__options"
                defaultValue="pending"
              >
                <option value="pending">Pendiente</option>
                <option value="in_transit">En tránsito</option>
                <option value="delivered">Entregado</option>
              </select>
            </li>
          </div>

          <li>
            <button type="submit" className="form__btn">
              Enviar
            </button>
          </li>
        </ul>
      </form>

      {/*** Panel Estado General ***/}
      <section className="container">
        <article className="container__general_state">
          <h2>Panel estado general</h2>
          <table className="container__general_state_table">
            <tbody>
              <tr>
                <th>Número total de guías activas</th>
                <td id="active__total__guides">
                  {guides.filter((guide: Guide) => guide.status !== 'Entregado').length}
                </td>
              </tr>
              <tr>
                <th>Guías en tránsito</th>
                <td id="transit__guides">
                  {guides.filter((guide: Guide) => guide.status === 'En tránsito').length}
                </td>
              </tr>
              <tr>
                <th>Guías entregadas</th>
                <td id="delivered__guides">
                  {guides.filter((guide: Guide) => guide.status === 'Entregado').length}
                </td>
              </tr>
            </tbody>
          </table>
        </article>

        {/*** Lista de Guias ***/}
        <article className="container__list_guides">
          <h2 className="container__list_guides__title">Lista de guías</h2>
          <div className="guide_data__wrap">
            <table className="guide_data">
            <thead>
              <tr>
                <th>Número de guía</th>
                <th>Destinatario</th>
                <th>Estado actual</th>
                <th>Origen</th>
                <th>Destino</th>
                <th>Fecha de la última actualización</th>
                <th>Edit</th>
              </tr>
            </thead>
            <tbody>
              {guides.length > 0 && (
                <>
                  {guides.map((guide: Guide, index: number) => (
                    <tr key={index}>
                      <td>{guide.guideNumber}</td>
                      <td>{guide.recipient}</td>
                      <td>{String(editingGuideNumber) === String(guide.guideNumber) ?
                        <select
                          name="initialState"
                          id={`initialState-${guide.guideNumber}`}
                          className="form__selector__options"
                          value={Object.keys(initialStateObj).find(
                           (key) => initialStateObj[key as keyof typeof initialStateObj] === guide.status
                          ) ?? "pending"}
                          onChange={(e) => dispatch(updateGuideStatus({
                            guideNumber: guide.guideNumber,
                            status: initialStateObj[e.target.value as keyof typeof initialStateObj]
                          }))}
                        >
                          <option value="pending">Pendiente</option>
                          <option value="in_transit">En tránsito</option>
                          <option value="delivered">Entregado</option>
                        </select> : guide.status}
                      </td>
                    <td>{guide.origin ?? guideOrigin}</td>
                    <td>{guide.destination ?? guideDestination}</td>
                    <td>{guide.date ?? guideDate}</td>
                    <td>
                      <button 
                        type="button" 
                        className="edit-btn"
                        onClick={() => setEditingGuideNumber(guide.guideNumber)}
                      >
                        ✏️
                      </button>
                    </td>
                  </tr>
                  ))}
                </>
              )}
            </tbody>
          </table>
          </div>
          <button
            type="button" 
            className="container__list_guides_btn"
            disabled={guides .length <= 0 }
            onClick={() => setEditingGuideNumber(null)}
          >
            Actualizar
          </button>
        </article>
      </section>
    </main>
  )
}

export default Home
