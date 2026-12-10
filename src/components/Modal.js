// A Bootstrap modal (pop-up window) controlled by React state instead of Bootstrap's JavaScript.
// The parent decides when to show it (conditional rendering) and passes:
//   props.title    - text in the header
//   props.onClose  - function to run when the user closes it
//   props.children - whatever is written between <Modal> and </Modal>
function Modal(props) {
  return (
    <div>
      <div className="modal d-block" role="dialog" onClick={props.onClose}>
        {/* stopPropagation: clicking inside the box should NOT close it */}
        <div className="modal-dialog modal-lg modal-dialog-centered" role="document" onClick={(e) => e.stopPropagation()}>
          <div className="modal-content">
            <div className="modal-header vu-modal-header">
              <h5 className="modal-title">{props.title}</h5>
              <button type="button" className="close" aria-label="Close" onClick={props.onClose}>
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div className="modal-body">{props.children}</div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show"></div>
    </div>
  );
}

export default Modal;
