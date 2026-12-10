
function PrimaryButton({ text, href }) {
    return (
        <>
            <a href={href} className='btn-primary'>{text}</a>
        </>
    )
}
function SecondaryButton({ text, href }) {
    return (
        <>
        <a href={href} className='btn-secondary'>{text}</a>
        </>
    )
}

export {PrimaryButton, SecondaryButton};