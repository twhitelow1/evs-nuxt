<template>
   <div class="Slider">
     <!-- Page width 'Boxed' of 'Full' -->
       <!-- Slider -->
     
       <div id="layerslider">
          <!-- Slide 1 -->
          <div class="ls-slide" data-ls="transition2d:104;timeshift:-2000;">
             <!-- Background image -->
             <img src="/img/kid1.webp" class="ls-bg"  alt="Slide background"/>
             <!-- Parallax Image -->
             <img src="/img/sun.png" class="ls-l img-responsive hidden-xs hidden-sm parallax1" alt="" data-ls="delayin:1000;easingin:fadeIn;parallaxlevel:7;">
             <!-- Text -->
             <div class="ls-l header-text container" data-ls="offsetxin:0;durationin:2000;delayin:1500;easingin:easeOutElastic;rotatexin:-90;transformoriginin:50% top 0;offsetxout:-200;durationout:1000;parallaxlevel:2;">
                <h1>Welcome to Eagle Valley Sitters</h1>
                <p class="subtitle hidden-xs"> Offering babysitting{{ features.petSitting ? ' and pet sitting' : '' }} services in Eagle &amp; Summit Counties of Colorado. </p>
                <!-- Button -->
                <div class="page-scroll hidden-xs">
                   <a class="btn" href="#about">Learn More!</a>
                   <a class="btn" href="https://eaglevalleysitters.enginehire.io/application-form/195/4186">Book A Sitter!</a>
                </div>
             </div>
             <!-- Parallax Image -->
             <img src="/img/flower.webp" class="ls-l img-responsive hidden-xs hidden-sm parallax2" alt="" data-ls="delayin:1500;easingin:fadeIn;parallaxlevel:6;">
          </div>
          <!-- Slide 2 -->
          <div class="ls-slide" data-ls="transition2d:104;timeshift:-2000;">
             <!-- Background image -->
             <img src="/img/sitter-playing-with-baby.webp" class="ls-bg"  alt="Slide background"/>
             <!-- Parallax Image -->
             <img src="/img/bee.webp" class="ls-l img-responsive hidden-xs hidden-sm parallax1" alt="" data-ls="delayin:1500;easingin:fadeIn;parallaxlevel:7;">
             <!-- Text -->
             <div class="ls-l header-text"  data-ls="offsetxin:0;durationin:2000;delayin:1500;easingin:easeOutElastic;rotatexin:-90;transformoriginin:50% top 0;offsetxout:-200;durationout:1000;parallaxlevel:2;">
                <a href="#long-term-nann"><h1>Looking for Long Term Care? </h1></a>
                <p class="subtitle hidden-xs"> We refer some of the best nannies and sitters in Colorado. </p>
                <!-- Button -->
                <div class="page-scroll hidden-xs">
                   <a class="btn" href="#long-term-nann">Learn More</a>
                </div>
             </div>
             <!-- Parallax Image -->
             <img src="/img/star.webp" class="ls-l img-responsive hidden-xs hidden-sm parallax2" alt="" data-ls="delayin:1500;easingin:fadeIn;parallaxlevel:6;">
          </div>
          <!-- Slide 3 (pet sitting) -->
          <div v-if="features.petSitting" class="ls-slide" data-ls="transition2d:104;timeshift:-2000;">
             <!-- Background image -->
             <img src="/img/petsitting.webp" class="ls-bg"  alt="Slide background"/>
             <!-- Parallax Image -->
             <img src="/img/sun.webp" class="ls-l img-responsive hidden-xs hidden-sm parallax1" alt="" data-ls="delayin:1000;easingin:fadeIn;parallaxlevel:7;">
             <!-- Text -->
             <div class="ls-l header-text container" data-ls="offsetxin:0;durationin:2000;delayin:1500;easingin:easeOutElastic;rotatexin:-90;transformoriginin:50% top 0;offsetxout:-200;durationout:1000;parallaxlevel:2;">
                <a  href="#pets"><h1>Now Offering Pet Sitting!</h1></a>
                <p class="subtitle hidden-xs"> We provide hourly pet sitting, overnight pet sitting, drop-in care, and dog walks. Let us watch over your fur babies.</p>
                <!-- Button -->
                <div class="page-scroll hidden-xs">
                   <a class="btn" href="#pets">Learn More!</a>
                   <a class="btn" href="https://eaglevalleysitters.enginehire.io/application-form/195/4186">Book Today!</a>
                </div>
             </div>
             <!-- Parallax Image -->
             <img src="/img/flower.webp" class="ls-l img-responsive hidden-xs hidden-sm parallax2" alt="" data-ls="delayin:1500;easingin:fadeIn;parallaxlevel:6;">
          </div>
           <!-- Slide 4 -->
           <div class="ls-slide" data-ls="transition2d:104;timeshift:-2000;">
             <!-- Background image -->
             <img src="/img/christmaspresents-baby.webp" class="ls-bg"  alt="Slide background"/>
             <!-- Parallax Image -->
             <img src="/img/bee.webp" class="ls-l img-responsive hidden-xs hidden-sm parallax1" alt="" data-ls="delayin:1500;easingin:fadeIn;parallaxlevel:7;">
             <!-- Text -->
             <div class="ls-l header-text"  data-ls="offsetxin:0;durationin:2000;delayin:1500;easingin:easeOutElastic;rotatexin:-90;transformoriginin:50% top 0;offsetxout:-200;durationout:1000;parallaxlevel:2;">
                <a href="#activities"><h1>Gift a Helping Hand!</h1></a>
                <p class="subtitle hidden-xs"> Babysitting Gift Cards for Cherished Parents</p>
                <!-- Button -->
                <div class="page-scroll hidden-xs">
                   <a class="btn" href="https://eaglevalleysitters.enginehire.io/pmyVoRYdlqYl5rAx/gift-cards">Buy A Gift Card</a>
                </div>
             </div>
             <!-- Parallax Image -->
             <img src="/img/star.webp" class="ls-l img-responsive hidden-xs hidden-sm parallax2" alt="" data-ls="delayin:1500;easingin:fadeIn;parallaxlevel:6;">
          </div>
          <!-- Slide 5 -->
          <div class="ls-slide" data-ls="transition2d:104;timeshift:-2000;">
             <!-- Background image -->
             <img src="/img/playingbylake.webp" class="ls-bg"  alt="Slide background"/>
             <!-- Parallax Image -->z
             <img src="/img/sun.webp" class="ls-l img-responsive hidden-xs hidden-sm parallax1" alt="" data-ls="delayin:1000;easingin:fadeIn;parallaxlevel:7;">
             <!-- Text -->
             <div class="ls-l header-text"  data-ls="offsetxin:0;durationin:2000;delayin:1500;easingin:easeOutElastic;rotatexin:-90;transformoriginin:50% top 0;offsetxout:-200;durationout:1000;parallaxlevel:2;">
                <a href="#activities"><h1>Your Kids Are On Vacation Too!</h1></a>
                <p class="subtitle hidden-xs"> We coordinate fun indoor and outdoor activities for kids to enjoy while visiting the high country of Colorado.</p>
                <!-- Button -->
                <div class="page-scroll hidden-xs">
                   <a class="btn" href="#activities">Activites</a>
                </div>
             </div>
             <!-- Parallax Image -->
             <img src="/img/star.webp" class="ls-l img-responsive hidden-xs hidden-sm parallax2" alt="" data-ls="delayin:1500;easingin:fadeIn;parallaxlevel:6;">
          </div>
          <!-- Slide 6 -->
          <div class="ls-slide" data-ls="transition2d:104;timeshift:-2000;">
             <!-- Background image -->
             <img src="/img/boy-with-phone2.webp" class="ls-bg"  alt="Slide background"/>
             <!-- Parallax Image -->
             <img src="/img/bee.webp" class="ls-l img-responsive hidden-xs hidden-sm parallax1" alt="" data-ls="delayin:1500;easingin:fadeIn;parallaxlevel:7;">
             <!-- Text -->
             <div class="ls-l header-text" id="mobile-app-slide" data-ls="offsetxin:0;durationin:2000;delayin:1500;easingin:easeOutElastic;rotatexin:-90;transformoriginin:50% top 0;offsetxout:-200;durationout:1000;parallaxlevel:2;">
                <a href="/mobile"><h1>Download our Free Mobile App!</h1></a>
                <p class="subtitle hidden-xs">  Download our mobile app for iOS and Android to book a sitter faster and more efficiently, communicate with your nanny, review your sitter, and more</p>
                <!-- Button -->
                <div class="page-scroll hidden-xs hidden-sm ">
                   <a class="btn" href="/mobile">Download Toady!</a>
                </div>
             </div>
             <!-- Parallax Image -->
             <img src="/img/star.webp" class="ls-l img-responsive hidden-xs hidden-sm parallax2" alt="" data-ls="delayin:1500;easingin:fadeIn;parallaxlevel:6;">
          </div>
          <!-- Slide 6 -->
          <div class="ls-slide" data-ls="transition2d:104;timeshift:-2000;">
             <!-- Background image -->
             <img src="/img/layout/playinginsnow.jpg" class="ls-bg"  alt="Slide background"/>
             <!-- Parallax Image -->
             <img src="/img/sun.png" class="ls-l img-responsive hidden-xs hidden-sm parallax1" alt="" data-ls="delayin:1000;easingin:fadeIn;parallaxlevel:7;">
             <!-- Text -->
             <div class="ls-l header-text"  data-ls="offsetxin:0;durationin:2000;delayin:1500;easingin:easeOutElastic;rotatexin:-90;transformoriginin:50% top 0;offsetxout:-200;durationout:1000;parallaxlevel:2;">
                <a href="https://eaglevalleysitters.enginehire.io/application-form/195/4175"><h1>We're Hiring!</h1></a>
                <p class="subtitle hidden-xs"> We are looking for qualified sitters, please click the button below to apply. </p>
                <!-- Button -->
                <div class="page-scroll hidden-xs">
                   <a class="btn" href="https://eaglevalleysitters.enginehire.io/application-form/195/4175">Apply Today!</a>
                </div>
             </div>
             <!-- Parallax Image -->
             <img src="/img/flower.webp" class="ls-l img-responsive hidden-xs hidden-sm parallax2" alt="" data-ls="delayin:1500;easingin:fadeIn;parallaxlevel:6;">
          </div>
       </div>
     
       <!-- /Layerslider ends-->
       <!-- Clouds SVG Divider -->
       <div class="hidden-xs container-fluid cloud-divider">
         <ClientOnly>
          <svg id="deco-clouds1" class="head" xmlns="http://www.w3.org/2000/svg" version="1.1" width="100%" height="100" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path d="M-5 100 Q 0 20 5 100 Z
                M0 100 Q 5 0 10 100
                M5 100 Q 10 30 15 100
                M10 100 Q 15 10 20 100
                M15 100 Q 20 30 25 100
                M20 100 Q 25 -10 30 100
                M25 100 Q 30 10 35 100
                M30 100 Q 35 30 40 100
                M35 100 Q 40 10 45 100
                M40 100 Q 45 50 50 100
                M45 100 Q 50 20 55 100
                M50 100 Q 55 40 60 100
                M55 100 Q 60 60 65 100
                M60 100 Q 65 50 70 100
                M65 100 Q 70 20 75 100
                M70 100 Q 75 45 80 100
                M75 100 Q 80 30 85 100
                M80 100 Q 85 20 90 100
                M85 100 Q 90 50 95 100
                M90 100 Q 95 25 100 100
                M95 100 Q 100 15 105 100 Z">
             </path>
          </svg>
         </ClientOnly>
       </div>
       <!-- / section ends-->
        </div>
 </template>
 
 <style>
 </style>
 

<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'

const { features } = useAppConfig()

// LayerSlider needs jQuery + greensock + transitions + the kreaturamedia
// plugin loaded IN STRICT ORDER. Nuxt's useHead with defer:true does not
// reliably guarantee execution order across all browsers/scenarios, which
// caused "$(...).layerSlider is not a function" errors on first load.
//
// To fix that for real, we load the LayerSlider scripts here, ourselves,
// chained by onload, then call layerSlider() once everything is ready.

let initialized = false
const SCRIPT_FLAG = '__ls_scripts_loaded__'

const loadScriptOnce = (src: string): Promise<void> => {
   return new Promise((resolve, reject) => {
      // If a <script> with this src is already in the DOM, don't add it again.
      const existing = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null
      if (existing) {
         if ((existing as any)._loaded) return resolve()
         existing.addEventListener('load', () => resolve())
         existing.addEventListener('error', () => reject(new Error('Failed: ' + src)))
         return
      }
      const s = document.createElement('script')
      s.src = src
      s.async = false
      s.onload = () => { (s as any)._loaded = true; resolve() }
      s.onerror = () => reject(new Error('Failed: ' + src))
      document.head.appendChild(s)
   })
}

const initSlider = () => {
   if (initialized) return
   const w: any = window as any
   if (!w.$ || !w.$.fn || typeof w.$.fn.layerSlider !== 'function') {
      console.warn('[LayerSlider] plugin not registered on jQuery after load')
      return
   }
   const $el = w.$('#layerslider')
   if (!$el.length) {
      console.warn('[LayerSlider] #layerslider element not found')
      return
   }
   const slideCount = $el.children('.ls-slide').length
   console.log('[LayerSlider] initializing with', slideCount, 'slides')

   $el.layerSlider({
      responsive: true,
      responsiveUnder: 1280,
      layersContainer: 1280,
      skin: 'fullwidth',
      hoverPrevNext: false,
      skinsPath: '/layerslider/skins/',
      autoStart: true,
      autoPlayVideos: false
   })
   initialized = true
}

const loadAllAndInit = async () => {
   const w: any = window as any
   try {
      // Ensure jQuery is present. If layouts/default.vue's deferred
      // jquery.min.js hasn't executed yet, load it ourselves first.
      if (!w.$ || !w.jQuery) {
         await loadScriptOnce('/js/jquery.min.js')
      }
      await loadScriptOnce('/layerslider/js/greensock.js')
      await loadScriptOnce('/layerslider/js/layerslider.transitions.js')
      await loadScriptOnce('/layerslider/js/layerslider.kreaturamedia.jquery.js')
      // Yield one tick so the plugin file's top-level eval can finalize
      // attaching $.fn.layerSlider before we call it.
      await new Promise(r => setTimeout(r, 0))
      initSlider()
   } catch (e) {
      console.error('[LayerSlider] failed to load scripts', e)
   }
}

onMounted(() => {
   if (typeof window === 'undefined') return
   loadAllAndInit()
})

onBeforeUnmount(() => {
   const w: any = window as any
   if (initialized && w.$) {
      try {
         const inst = w.$('#layerslider')
         if (inst.length && typeof inst.layerSlider === 'function') {
            inst.layerSlider('destroy')
         }
      } catch (e) {
         console.warn('[LayerSlider] destroy failed:', e)
      }
      initialized = false
   }
})
</script>
