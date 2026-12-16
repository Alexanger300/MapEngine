import FlexCarousel from './FlexCarousel';
import assets from './assetsData'

export default function AssetsPresentation(){
    return(
      
<div style={{ width: '100%', height: '100%', position: 'relative' }}>
  <section id="assetspresentation">
  <h1>Présentation des Assets</h1>
  <FlexCarousel
    items={assets}
    preset="liquid"
    intro="none"
    cardHeight={0.5}
    verticalPosition={0.4}
    gap={36}
    squeeze={0.2}
    focusOnClick
    captions
    fit="natural"
    radius={0}
    lensWidth={2}
    lensHeight={2}
    tilt={0}
    roundness={1}
    bend={0.34}
    reach={0.38}
    curl="twist"
    dispersion={0.45}
    liquid={0}
    followCursor={false}
    autoplay={false}
    interval={0.01}
    captureWheel
/>
</section>
</div>
        
    )
}