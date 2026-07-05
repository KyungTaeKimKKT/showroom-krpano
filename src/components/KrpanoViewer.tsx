import { useEffect } from 'react'

declare global {
  interface Window {
    embedpano: any
    removepano: any
  }
}

interface KrpanoViewerProps {
  /**
   * 예)
   * /showroom/apartment
   * /showroom/wbss13
   */
  base: string

  width?: string
  height?: string
}

export default function KrpanoViewer({
  base,
  width = '100%',
  height = '100vh',
}: KrpanoViewerProps) {
  useEffect(() => {
    const viewerId = 'krpano-viewer'

    const start = () => {
      if (window.embedpano) {
        window.embedpano({
          target: viewerId,

          xml: `${base}/tour.xml`,

          html5: 'only',

          passQueryParameters: 'xml,skin_settings.littleplanetintro,editmode',
        })
      }
    }

    //
    // 이미 로딩되어 있으면 재사용
    //
    if (window.embedpano) {
      start()
    } else {
      const script = document.createElement('script')

      script.src = `${base}/krpano.js`

      script.async = true

      script.onload = start

      document.body.appendChild(script)

      return () => {
        if (window.removepano) window.removepano(viewerId)

        document.body.removeChild(script)
      }
    }

    return () => {
      if (window.removepano) window.removepano(viewerId)
    }
  }, [base])

  return (
    <div
      id="krpano-viewer"
      style={{
        width,
        height,
      }}
    />
  )
}
