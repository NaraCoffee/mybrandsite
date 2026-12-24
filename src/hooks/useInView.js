import React, { useEffect, useRef, useState } from 'react'

const useInView = (threshold = 0.3, once = true) => {
    const ref = useRef(null)

    const [inView, setInView] = useState(false)

    useEffect(() => {
        const el = ref.current

        if (!el) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!once) {
                    setInView(entry.isIntersecting)
                } else if (entry.isIntersecting) {
                    setInView(true)
                    observer.disconnect()
                }
            },
            { threshold },
        )
        observer.observe(el)

        return () => observer.disconnect()

    }, [threshold, once])


    return [ref, inView]
}

export default useInView