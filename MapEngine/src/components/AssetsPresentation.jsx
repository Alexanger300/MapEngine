import FlexCarousel from './FlexCarousel';
import image1 from '../assets/image.png'
import image2 from '../assets/image2.png'
import image3 from '../assets/image3.png'
const items = [
  { src: image1, alt: 'A chrome sculpture', title: 'Iridescence' },
  { src: image2, alt: 'A figure on a white set', title: 'White Room' },
  { src: image3, alt: 'A clay bust in profile', title: 'Clay Study', subtitle: 'Studio 04' }
];

export default function AssetsPresentation(){
    return(
      
<div style={{ width: '100%', height: '100%', position: 'relative' }}>
  <section id="assetspresentation">
  <FlexCarousel
    items={items}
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
    autoplay
    interval={0.01}
    captureWheel
/>
</section>
</div>
        
    )
}