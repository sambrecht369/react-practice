import './Modal.css';

function Modal({modalTitle, opt1, opt2, confirmModal, cancelModal}) {
    return (
        <div>
            <div className="modal">
                <p className="modal__title">{modalTitle}</p>
                <div className="modal__buttons">
                    <button className="btn btn__cancel" onClick={cancelModal}>{opt1}</button>
                    <button className="btn" onClick={confirmModal}>{opt2}</button>
                </div>
            </div>
            <div className="backdrop" />
        </div>
    );
}

export default Modal;