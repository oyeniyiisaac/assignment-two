
const Card = ({ img, pTest, h2Test, p2Test, p3Test, progressBar, progressBgBar, progressive }) => {
    const bgClass = progressBgBar || 'bg-gray-200 w-full rounded-full h-3';
    const barClass = progressBar || 'bg-[#f58b1e] w-1/2 h-3 rounded-full';
    const progressiveClass = progressive;

    return (
        <>
            <div className="bg-[#ffffff] shadow-xl w-[250px] rounded-md m-4">
                <img src={img} style={{width:"250px", height: "200px", borderTopRightRadius:"10px", borderTopLeftRadius:"10px"}} alt="" />
                <p className="px-2 text-[15px]">{pTest}</p>
                <h2 className="px-2 text-[20px] font-semibold">{h2Test}</h2>
                <p className="px-2 text-[14px] line-through text-[#998b9d] font-normal"> {p2Test} </p>
                <div className={progressiveClass}>
                    <p>{p3Test} items left</p>
                    <div className={bgClass}>
                        <div className={barClass}></div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Card
