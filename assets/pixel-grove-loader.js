/* Pixel Grove CC0 animated wildlife sprites.
 * Source: https://github.com/goemon-labs/pixel-grove
 * License: CC0 1.0 Universal. Original 16-bit sprite batches are copied into this repository.
 */
(function(){
  const batches=[1,31,41,51,71,91,121,141,151,371,391,541,571,671,811,911,1111];
  const cache=new Map();
  window.pixelBatch=function(key,makers){if(document.currentScript)document.currentScript.makers=makers;};
  function loadBatch(id){
    if(cache.has(id))return cache.get(id);
    const promise=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='assets/pixel-grove/'+id+'-16bit.js';
      script.onload=()=>{const makers=script.makers;script.remove();makers?resolve(makers):reject(new Error('Pixel Grove batch did not register: '+id));};
      script.onerror=()=>{script.remove();reject(new Error('Could not load Pixel Grove batch '+id));};
      document.head.appendChild(script);
    });
    cache.set(id,promise);return promise;
  }
  const roster={
    fox:[1,1],penguin:[31,2],turtle:[41,2],otter:[51,2],hedgehog:[71,2],
    whale:[91,2],manta:[121,1],flamingo:[121,2],owl:[141,2],seal:[151,2],
    elephant:[371,2],giraffe:[391,2],pufferfish:[541,2],clownfish:[571,2],
    zebra:[671,2],deer:[811,2],bear:[811,3],wolf:[811,4],lion:[811,5],tiger:[811,6],
    dolphin:[911,3],goldfish:[911,4],octopus:[911,5],shark:[1111,4],tuna:[1111,5],
    carp:[1111,6],squid:[1111,7],jellyfish:[1111,8],crab:[1111,9],kraken:[151,1]
  };
  window.animalSprites=Object.create(null);
  window.loadAnimalSprites=async function(){
    await Promise.all(batches.map(loadBatch));
    for(const [name,[batch,index]] of Object.entries(roster)){
      const makers=await loadBatch(batch);
      window.animalSprites[name]=makers[index]();
    }
    return Object.keys(window.animalSprites).length;
  };
})();