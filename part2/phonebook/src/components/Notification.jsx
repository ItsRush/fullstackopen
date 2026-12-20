const Notification =({errorMessage, successMessage}) => {
  const successStyle = {
    padding: 5,
    color: 'green',
    border: '1px solid green'
  }
  const errorStyle = {
    padding: 5,
    color: 'red',
    border: '1px solid red'
  }
    if(errorMessage){
        return(
            <div style={errorStyle}>
                {errorMessage}
            </div>
        )
    }
    return(
        <>
        {successMessage ? <p style={successStyle}>{successMessage}</p> : ''}
        {errorMessage ? <p style={errorStyle}>{errorMessage}</p> : ''}
        </>

    )
}

export default Notification