declare module 'react-leaflet-cluster' {
  import { ComponentProps, FC, ReactNode } from 'react'
  import { MarkerClusterGroupOptions } from 'leaflet'

  interface MarkerClusterGroupProps extends MarkerClusterGroupOptions {
    children: ReactNode
    chunkedLoading?: boolean
  }

  const MarkerClusterGroup: FC<MarkerClusterGroupProps>
  export default MarkerClusterGroup
}
