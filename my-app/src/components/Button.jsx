export default function Button(props) {
    return (
        <>
        <a className={`${props.design}`} href={`${props.link}`}>{props.value} <i class="fi fi-rr-angle-right"></i></a>
        </>
    )
}