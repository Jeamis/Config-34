import React, { useState, useRef, useEffect } from 'react';
import { FormData, Step, Product } from './types';
import { INITIAL_DATA, PRODUCTS } from './constants';
import { StepLayout } from './components/StepLayout';
import { SelectionCard } from './components/SelectionCard';
import { Button } from './components/Button';
import { 
  Home, Grip, ThermometerSun, Snowflake, Zap, ArrowRight, ArrowLeft, 
  MapPin, Flame, Factory, Banknote, Mail, Phone, User, CheckCircle, Info,
  RefreshCw, Ruler, AlertCircle, Droplets, ChevronRight, ExternalLink
} from 'lucide-react';

export default function App() {
  const [step, setStep] = useState<Step>('HOME');
  const [data, setData] = useState<FormData>(INITIAL_DATA);
  const topRef = useRef<HTMLDivElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  // Scroll to top on step change
  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [step]);

  // SEO Updates
  useEffect(() => {
    let title = "Configurez votre pompe à chaleur résidentielle en 2 minutes | Froid Sud Énergie |";
    let description = "Quel type de chauffage ou climatisation pour votre maison ? Laissez-vous guider par notre configurateur en ligne pour définir la meilleure solution et obtenir un devis.";
    let urlPath = "/";

    switch(step) {
      case 'HOME':
        title = "Configurez votre pompe à chaleur résidentielle en 2 minutes | Froid Sud Énergie |";
        description = "Quel type de chauffage ou climatisation pour votre maison ? Laissez-vous guider par notre configurateur en ligne pour définir la meilleure solution et obtenir un devis gratuit.";
        urlPath = "/accueil";
        break;
      case 'P1_ROOMS':
        title = "Nombre de pièces à équiper - Pompe à chaleur | Froid Sud Énergie";
        description = "Indiquez le nombre de pièces à équiper pour votre pompe à chaleur air-air. Mono-split ou multi-split, trouvez la solution adaptée.";
        urlPath = "/etape-pieces";
        break;
      case 'P1_NEEDS':
        title = "Chauffage ou Climatisation ? Configurez votre confort à Montpellier | Froid Sud Énergie";
        description = "Définissez votre besoin : chauffage efficace ou climatisation réversible ? Utilisez notre configurateur en ligne Froid Sud Énergie pour choisir la solution parfaite pour votre logement à Montpellier. Gratuit et rapide !";
        urlPath = "/configurateur-chauffage-climatisation/besoins.html";
        break;
      case 'P1_UNIT_TYPE':
        title = "Quelle unité intérieure de PAC préférée ? Configurez votre confort | Froid Sud Énergie";
        description = "Définissez le style de votre unité intérieure : console, gainable, cassette ou murale ? Utilisez notre configurateur Froid Sud Énergie pour une solution sur-mesure à Montpellier et alentours. Gratuit et rapide !";
        urlPath = "/configurateur-chauffage-climatisation/choix-type-unite-interieure.html";
        break;
      case 'P1_ROOM_COUNT':
        title = "Combien de pièces ? | Froid Sud Énergie";
        description = "Sélectionnez le nombre exact de pièces à équiper avec votre pompe à chaleur multi-split.";
        urlPath = "/etape-nombre-pieces-exact";
        break;
      case 'P1_ROOM_DETAILS':
        title = "Dimensionnez votre PAC : Superficie et Nombre de Pièces | Froid Sud Énergie";
        description = "Calculez précisément vos besoins en pompe à chaleur et climatisation. Remplissez la superficie, le volume et le nombre de pièces de votre logement à Montpellier pour obtenir une solution sur-mesure et performante.";
        urlPath = "/configurateur-chauffage-climatisation/choix-superficie-nombre-pieces.html";
        break;
      case 'P1_PRODUCT':
        title = "Mitsubishi, Daikin, Toshiba : Sélectionnez votre PAC à Montpellier | Froid Sud Énergie";
        description = "Quel type d'unité pour votre logement : murale, console, gainable ? Choisissez votre PAC de marque Mitsubishi, Daikin ou Toshiba. Configurez votre solution sur-mesure à Montpellier et alentours.";
        urlPath = "/configurateur-chauffage-climatisation/choix-marque-type-unite.html";
        break;
      case 'P1_SUMMARY':
        title = "Votre Solution PAC & Clim Idéale à Montpellier est Prête | Froid Sud Énergie";
        description = "Découvrez votre configuration personnalisée de pompe à chaleur ou climatisation. Obtenez une estimation précise pour votre confort durable à Montpellier. Demandez votre devis gratuit dès maintenant !";
        urlPath = "/configurateur-chauffage-climatisation/resultat-votre-solution-ideale.html";
        break;
    }

    document.title = title;
    
    let metaDescription = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute("content", description);

    // Update URL without reloading
    window.history.pushState({}, '', urlPath);

  }, [step]);

  const updateData = (updates: Partial<FormData>) => {
    setData(prev => ({ ...prev, ...updates }));
  };

  const resetConfig = () => {
    setData(INITIAL_DATA);
    setStep('HOME');
  };

  // --- Navigation Logic ---
  const goBack = () => {
    const flow: Step[] = [
      'HOME', 'P1_ROOMS', 'P1_ROOM_COUNT', 'P1_ROOM_DETAILS', 'P1_NEEDS', 'P1_UNIT_TYPE', 'P1_BRANDS', 'P1_PRODUCT', 'P1_SUMMARY'
    ];
    
    // Default sequential back
    const currentIndex = flow.indexOf(step);
    if (currentIndex > 0) {
      let prevStep = flow[currentIndex - 1];
      if (prevStep === 'P1_ROOM_COUNT' && data.rooms === '1') {
        prevStep = 'P1_ROOMS';
      }
      setStep(prevStep);
    }
  };

  const nextStep = (target?: Step) => {
    if (target) {
      setStep(target);
      return;
    }
    
    // Default Flow
    switch (step) {
      case 'HOME': setStep('P1_ROOMS'); break;
      case 'P1_ROOMS': 
        if (data.rooms === 'multiple') setStep('P1_ROOM_COUNT');
        else setStep('P1_ROOM_DETAILS');
        break;
      case 'P1_ROOM_COUNT': 
        if (data.roomDetails.length !== data.roomCount) {
          const newDetails = Array.from({ length: data.roomCount }).map((_, i) => {
            return data.roomDetails[i] || { id: `room-${Date.now()}-${i}`, name: '', surface: 20 };
          });
          updateData({ roomDetails: newDetails });
        }
        setStep('P1_ROOM_DETAILS'); 
        break;
      case 'P1_ROOM_DETAILS': setStep('P1_NEEDS'); break;
      case 'P1_NEEDS': setStep('P1_UNIT_TYPE'); break;
      case 'P1_UNIT_TYPE': setStep('P1_BRANDS'); break;
      case 'P1_BRANDS': setStep('P1_PRODUCT'); break;
      case 'P1_PRODUCT': setStep('P1_SUMMARY'); break;
      default: break;
    }
  };

  // --- Render Helpers ---
  const getPhaseTitle = () => {
    if (step === 'HOME') return 'ACCUEIL';
    if (step === 'P1_SUMMARY') return '2. RÉCAPITULATIF';
    if (step.startsWith('P1')) return '1. VOTRE PROJET';
    return '';
  };

  const filteredProducts = PRODUCTS.filter(p => {
    // 1. Filter by Type
    if (p.type !== data.unitType) return false;

    // 2. Filter by Brand
    if (data.selectedBrands.length > 0 && !data.selectedBrands.includes(p.series)) return false;

    // 3. Filter by Surface
    if (data.rooms === '1') {
      const surfaceToCompare = data.roomDetails[0]?.surface || 35;
      const fitsMax = surfaceToCompare <= (p.maxSurface * 1.2); // +20% tolerance
      const fitsMin = surfaceToCompare >= (p.minSurface * 0.5); // Tolerance for small rooms
      return fitsMax && fitsMin;
    } else {
      // For multi-split, we just show the available indoor unit styles
      return true;
    }
  });

  return (
    <div className="w-full flex flex-col font-sans bg-transparent">
      {/* Breadcrumbs */}
      {step !== 'HOME' && (
        <div className="w-full bg-white h-14 border-b border-gray-200 flex items-center justify-center px-4 shadow-sm overflow-x-auto">
          <div className="flex items-center text-xs md:text-sm font-medium whitespace-nowrap">
            
            {/* Step 1: Votre Projet */}
            <div 
              onClick={() => {
                if (['P1_BRANDS', 'P1_PRODUCT', 'P1_SUMMARY'].includes(step)) {
                  setStep('P1_ROOMS');
                }
              }}
              className={`flex items-center gap-2 transition-colors ${['P1_ROOMS', 'P1_NEEDS', 'P1_UNIT_TYPE', 'P1_ROOM_COUNT', 'P1_ROOM_DETAILS'].includes(step) ? 'text-brand-blue' : 'text-slate-500 hover:text-brand-blue cursor-pointer'}`}
            >
              <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${['P1_ROOMS', 'P1_NEEDS', 'P1_UNIT_TYPE', 'P1_ROOM_COUNT', 'P1_ROOM_DETAILS'].includes(step) ? 'border-brand-blue bg-brand-blue text-white' : 'border-gray-300'}`}>1</div>
              <span className="hidden sm:inline">Votre Projet</span>
              <span className="sm:hidden">Projet</span>
            </div>

            <div className="w-4 md:w-8 h-[1px] bg-gray-300 mx-2 md:mx-4"></div>

            {/* Step 2: Sélection Marques */}
            <div 
              onClick={() => {
                if (['P1_PRODUCT', 'P1_SUMMARY'].includes(step)) {
                  setStep('P1_BRANDS');
                }
              }}
              className={`flex items-center gap-2 transition-colors ${step === 'P1_BRANDS' ? 'text-brand-blue' : ['P1_PRODUCT', 'P1_SUMMARY'].includes(step) ? 'text-slate-500 hover:text-brand-blue cursor-pointer' : 'text-gray-300'}`}
            >
              <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${step === 'P1_BRANDS' ? 'border-brand-blue bg-brand-blue text-white' : ['P1_PRODUCT', 'P1_SUMMARY'].includes(step) ? 'border-gray-300' : 'border-gray-200'}`}>2</div>
              <span className="hidden sm:inline">Sélection Marques</span>
              <span className="sm:hidden">Marques</span>
            </div>

            <div className="w-4 md:w-8 h-[1px] bg-gray-300 mx-2 md:mx-4"></div>

            {/* Step 3: Choix Produit */}
            <div 
              onClick={() => {
                if (step === 'P1_SUMMARY') {
                  setStep('P1_PRODUCT');
                }
              }}
              className={`flex items-center gap-2 transition-colors ${step === 'P1_PRODUCT' ? 'text-brand-blue' : step === 'P1_SUMMARY' ? 'text-slate-500 hover:text-brand-blue cursor-pointer' : 'text-gray-300'}`}
            >
              <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${step === 'P1_PRODUCT' ? 'border-brand-blue bg-brand-blue text-white' : step === 'P1_SUMMARY' ? 'border-gray-300' : 'border-gray-200'}`}>3</div>
              <span className="hidden sm:inline">Choix Produit</span>
              <span className="sm:hidden">Produit</span>
            </div>

            <div className="w-4 md:w-8 h-[1px] bg-gray-300 mx-2 md:mx-4"></div>

            {/* Step 4: Récapitulatif */}
            <div className={`flex items-center gap-2 transition-colors ${step === 'P1_SUMMARY' ? 'text-brand-blue' : 'text-gray-300'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${step === 'P1_SUMMARY' ? 'border-brand-blue bg-brand-blue text-white' : 'border-gray-200'}`}>4</div>
              <span className="hidden sm:inline">Récapitulatif</span>
              <span className="sm:hidden">Récap</span>
            </div>

          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow bg-transparent p-2 md:p-4" ref={topRef}>
        <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-sm min-h-[400px] p-4 md:p-6 relative mb-4">
          
          {/* Top Actions */}
          <div className="flex flex-wrap justify-between items-center mb-4 gap-2 border-b border-gray-100 pb-2">
            <a href="https://www.clim34.fr" className="text-sm font-medium text-slate-600 hover:text-brand-blue flex items-center gap-2 transition-colors bg-slate-50 px-4 py-2 rounded-lg border border-slate-200 hover:border-brand-blue">
              <ArrowLeft size={16} /> Quitter le configurateur
            </a>
            <button onClick={resetConfig} className="text-sm font-medium text-slate-600 hover:text-brand-blue flex items-center gap-2 transition-colors bg-slate-50 px-4 py-2 rounded-lg border border-slate-200 hover:border-brand-blue">
              <RefreshCw size={16} /> Recommencer
            </button>
          </div>

          <div className="mb-2">
             <span className="text-brand-blue font-bold tracking-wider text-xs uppercase">{getPhaseTitle()}</span>
          </div>

          {/* --- STEP: HOME --- */}
          {step === 'HOME' && (
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto py-2">
              <h1 className="text-2xl md:text-4xl font-bold text-brand-dark mb-4">
                Configurez votre pompe à chaleur
              </h1>
              <p className="text-base md:text-lg text-slate-600 mb-6 max-w-3xl">
                Vous êtes à la recherche d'une solution de chauffage ou de climatisation ? 
                Laissez-vous guider par notre outil de pré-sélection pour définir le produit qui pourrait être installé chez vous. 
                Vous pourrez également être mis en relation avec un installateur proche de chez vous afin d'obtenir un devis complet.
              </p>
              
              <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden mb-6 border border-gray-100">
                <img 
                  src="https://i.postimg.cc/2y5yh5zS/Lifestyle-Split-unit-air-conditioner-pre-filled-SC-6053-white-d721c22c-9d1f-4f78-9bb6-2db954da777b.png" 
                  alt="Pompe à chaleur air-air" 
                  className="w-full h-48 md:h-64 object-cover"
                />
                <div className="p-6">
                  <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-3">Pompe à chaleur air-air (chauffage et climatisation)</h2>
                  <ul className="text-left text-sm md:text-base text-slate-600 space-y-2 mb-6">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                      <span>Vous souhaitez économiser de l'énergie et réduire vos émissions de carbone en hiver tout en vous réjouissant à l'idée d'un confort estival dans une ou plusieurs pièces ?</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                      <span>Vous avez actuellement un dispositif de chauffage électrique et souhaitez réduire vos factures énergétiques ?</span>
                    </li>
                  </ul>
                  <Button onClick={() => nextStep()} className="w-full md:w-auto text-base px-6 py-3">
                    Commencez maintenant <ArrowRight className="ml-2" size={18} />
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* --- STEP: P1_ROOMS --- */}
          {step === 'P1_ROOMS' && (
            <StepLayout 
              title="Combien de pièces souhaitez-vous équiper ?"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                <SelectionCard 
                  selected={data.rooms === '1'}
                  onClick={() => { 
                    updateData({ 
                      rooms: '1', 
                      roomCount: 1, 
                      roomDetails: [{ id: `room-${Date.now()}`, name: '', surface: 35 }] 
                    }); 
                    setTimeout(() => nextStep(), 300); 
                  }}
                  label="1 pièce (Mono-split)"
                  icon={<div className="w-16 h-16 border-2 border-current rounded flex items-center justify-center"><div className="w-10 h-10 border-2 border-current" /></div>}
                />
                <SelectionCard 
                  selected={data.rooms === 'multiple'}
                  onClick={() => { updateData({ rooms: 'multiple' }); setTimeout(() => nextStep(), 300); }}
                  label="Plusieurs pièces (Multi-split)"
                  icon={<div className="w-16 h-16 border-2 border-current rounded flex items-center justify-center relative"><div className="absolute top-2 left-2 w-6 h-6 border border-current"/><div className="absolute bottom-2 right-2 w-6 h-6 border border-current"/></div>}
                />
              </div>
            </StepLayout>
          )}

          {/* --- STEP: P1_NEEDS --- */}
          {step === 'P1_NEEDS' && (
            <StepLayout 
              title="Quel est votre besoin principal : chauffage ou climatisation ?"
              subtitle="En fonction de vos attentes, nous vous proposerons la solution la plus adaptée."
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <SelectionCard 
                  selected={data.need === 'heating'}
                  onClick={() => { 
                    // Reset downstream choices when need changes
                    updateData({ need: 'heating', unitType: null, selectedProduct: null }); 
                  }}
                  label="Chauffage en hiver"
                  icon={<ThermometerSun className="w-12 h-12" />}
                />
                <SelectionCard 
                  selected={data.need === 'cooling'}
                  onClick={() => { 
                     // Reset downstream choices when need changes
                    updateData({ need: 'cooling', unitType: null, selectedProduct: null }); 
                  }}
                  label="Rafraîchissement en été"
                  icon={<Snowflake className="w-12 h-12" />}
                />
                 <SelectionCard 
                  selected={data.need === 'both'}
                  onClick={() => { 
                     // Reset downstream choices when need changes
                    updateData({ need: 'both', unitType: null, selectedProduct: null }); 
                  }}
                  label="Chauffage & Climatisation"
                  icon={<div className="flex"><ThermometerSun className="w-8 h-8 mr-1"/><Snowflake className="w-8 h-8"/></div>}
                  description="Solution réversible complète"
                />
              </div>
              <div className="mt-6 flex justify-end">
                <Button disabled={!data.need} onClick={() => nextStep()}>Suivant <ArrowRight size={16}/></Button>
              </div>
            </StepLayout>
          )}

          {/* --- STEP: P1_UNIT_TYPE --- */}
          {step === 'P1_UNIT_TYPE' && (
            <StepLayout 
              title="Quel type d'unité intérieure préférez-vous ?"
              subtitle={
                data.need === 'heating' 
                  ? "Pour un confort optimal en mode chauffage, les Consoles sont recommandées."
                  : data.need === 'cooling'
                  ? "Pour le rafraîchissement, les unités Murales et Gainables sont les plus efficaces."
                  : "Pour une solution réversible complète, choisissez selon l'intégration souhaitée."
              }
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <SelectionCard 
                  selected={data.unitType === 'wall'}
                  onClick={() => updateData({ unitType: 'wall' })}
                  label="Mural"
                  description="Idéal pour une installation au-dessus d'une porte."
                  icon={<svg width="48" height="32" viewBox="0 0 48 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-4"><rect x="4" y="4" width="40" height="24" rx="6"/></svg>}
                />
                <SelectionCard 
                  selected={data.unitType === 'console'}
                  onClick={() => updateData({ unitType: 'console' })}
                  label="Console"
                  description="Pour une installation au sol, similaire à un radiateur (Top Chauffage)."
                  icon={<svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-4"><rect x="4" y="4" width="32" height="32" rx="4"/></svg>}
                />
                <SelectionCard 
                  selected={data.unitType === 'ducted'}
                  onClick={() => updateData({ unitType: 'ducted' })}
                  label="Gainable"
                  description="Dissimulée dans le plafond : seules les grilles sont visibles."
                  icon={<svg width="48" height="24" viewBox="0 0 48 24" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-4 mt-4"><rect x="4" y="4" width="40" height="16" rx="2"/></svg>}
                />
              </div>
              <div className="mt-6 flex justify-between max-w-4xl mx-auto w-full">
                <Button variant="ghost" onClick={goBack}><ArrowLeft size={16}/> Retour</Button>
                <Button disabled={!data.unitType} onClick={() => nextStep()}>Suivant <ArrowRight size={16}/></Button>
              </div>
            </StepLayout>
          )}

          {/* --- STEP: P1_ROOM_COUNT --- */}
          {step === 'P1_ROOM_COUNT' && (
            <StepLayout 
              title="Combien de pièces souhaitez-vous équiper ?"
              subtitle="Sélectionnez le nombre de pièces à raccorder à votre groupe extérieur."
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
                {[2, 3, 4, 5].map(num => (
                  <div 
                    key={num}
                    onClick={() => {
                      const newDetails = Array.from({ length: num }, (_, i) => ({
                        id: i + 1,
                        name: i === 0 ? 'Salon / Séjour' : `Chambre ${i}`,
                        surface: i === 0 ? 35 : 15
                      }));
                      updateData({ roomCount: num, roomDetails: newDetails });
                      setTimeout(() => nextStep(), 300);
                    }}
                    className={`
                      border-2 rounded-xl p-6 cursor-pointer flex flex-col items-center justify-center transition-all
                      ${data.roomCount === num ? 'border-brand-blue bg-blue-50 text-brand-blue' : 'border-gray-200 hover:border-brand-blue/50 text-slate-600'}
                    `}
                  >
                    <span className="text-3xl font-bold mb-2">{num}</span>
                    <span className="text-sm font-medium text-center">{num === 5 ? '5 pièces ou +' : 'pièces'}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-between max-w-2xl mx-auto w-full">
                <Button variant="ghost" onClick={goBack}><ArrowLeft size={16}/> Retour</Button>
                <Button disabled={!data.roomCount} onClick={() => nextStep()}>Suivant <ArrowRight size={16}/></Button>
              </div>
            </StepLayout>
          )}

          {/* --- STEP: P1_ROOM_DETAILS --- */}
          {step === 'P1_ROOM_DETAILS' && (
             <StepLayout 
               title={data.rooms === '1' ? "Quelle est la surface de la pièce ?" : "Détaillez les pièces à équiper"}
               subtitle={data.rooms === '1' ? "Ajustez la surface de votre pièce." : "Ajustez la surface pour chaque pièce et ajoutez-en si besoin (maximum 5)."}
             >
               <div className="max-w-3xl mx-auto space-y-4 py-2">
                 {data.roomDetails.map((room, index) => (
                   <div key={room.id} className="bg-slate-50 p-4 rounded-xl border border-gray-100 flex flex-col sm:flex-row gap-4 items-center relative">
                      {data.rooms === 'multiple' && data.roomDetails.length > 2 && (
                        <button 
                          onClick={() => {
                            const newDetails = data.roomDetails.filter((_, i) => i !== index);
                            updateData({ roomDetails: newDetails, roomCount: newDetails.length });
                          }}
                          className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                          title="Supprimer cette pièce"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                        </button>
                      )}
                      <div className="w-full sm:w-1/3">
                        <label className="block text-lg font-bold text-brand-dark mb-1">Pièce {index + 1}</label>
                      </div>
                      <div className="w-full sm:w-2/3">
                        <div className="flex justify-between mb-2">
                          <label className="font-medium text-slate-700 flex items-center gap-2"><Grip size={18}/> Surface</label>
                          <span className="text-brand-blue font-bold text-lg">{room.surface} m²</span>
                        </div>
                        <input 
                          type="range" min="5" max="150" step="1"
                          value={room.surface}
                          onChange={(e) => {
                            const newDetails = [...data.roomDetails];
                            newDetails[index].surface = parseInt(e.target.value);
                            updateData({ roomDetails: newDetails });
                          }}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                        />
                      </div>
                   </div>
                 ))}
                 
                 {data.rooms === 'multiple' && data.roomDetails.length < 5 && (
                   <div className="flex justify-center mt-4">
                     <Button 
                       variant="outline" 
                       onClick={() => {
                         const newDetails = [...data.roomDetails, { id: Date.now(), name: `Pièce ${data.roomDetails.length + 1}`, surface: 15 }];
                         updateData({ roomDetails: newDetails, roomCount: newDetails.length });
                       }}
                     >
                       + Ajouter une pièce
                     </Button>
                   </div>
                 )}
               </div>
               <div className="mt-6 flex justify-between max-w-3xl mx-auto w-full">
                <Button variant="ghost" onClick={goBack}><ArrowLeft size={16}/> Retour</Button>
                <Button onClick={() => nextStep()}>Suivant <ArrowRight size={16}/></Button>
              </div>
             </StepLayout>
          )}

          {/* --- STEP: P1_BRANDS --- */}
          {step === 'P1_BRANDS' && (
             <StepLayout 
               title="Quelles marques préférez-vous ?"
               subtitle="Sélectionnez une ou plusieurs marques pour filtrer les résultats. Vous pouvez modifier ce choix à tout moment."
             >
               <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                 {Array.from(new Set(PRODUCTS.map(p => p.series))).map(brand => {
                   const isSelected = data.selectedBrands.includes(brand);
                   return (
                     <div 
                       key={brand}
                       onClick={() => {
                         const newBrands = isSelected 
                           ? data.selectedBrands.filter(b => b !== brand)
                           : [...data.selectedBrands, brand];
                         updateData({ selectedBrands: newBrands });
                       }}
                       className={`
                         border-2 rounded-xl p-4 cursor-pointer flex flex-col items-center justify-center transition-all h-24
                         ${isSelected ? 'border-brand-blue bg-blue-50 text-brand-blue shadow-sm' : 'border-gray-200 hover:border-brand-blue/50 text-slate-600'}
                       `}
                     >
                       <span className="font-bold text-lg text-center">{brand}</span>
                       {isSelected && <CheckCircle className="w-5 h-5 mt-2 text-brand-blue" />}
                     </div>
                   );
                 })}
               </div>
               <div className="mt-8 flex justify-between max-w-4xl mx-auto w-full">
                 <Button variant="ghost" onClick={goBack}><ArrowLeft size={16}/> Retour</Button>
                 <Button disabled={data.selectedBrands.length === 0} onClick={() => nextStep()}>Suivant <ArrowRight size={16}/></Button>
               </div>
             </StepLayout>
          )}

          {/* --- STEP: P1_PRODUCT --- */}
          {step === 'P1_PRODUCT' && (
             <StepLayout title="Sélectionnez votre produit préféré">
                {filteredProducts.length === 0 ? (
                  <div className="text-center py-12">
                     <AlertCircle className="w-12 h-12 text-orange-400 mx-auto mb-4"/>
                     <p className="text-lg text-slate-600">Aucun produit standard ne correspond exactement à vos critères de surface.</p>
                     <p className="text-sm text-slate-500 mt-2">Surface actuelle : {data.roomDetails[0]?.surface || 0} m².</p>
                     <p className="text-sm text-slate-500 mt-2">Veuillez nous contacter directement pour une solution sur mesure ou ajuster la surface.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {(() => {
                      const paddedProducts = [...filteredProducts];
                      const remainder = paddedProducts.length % 4;
                      if (remainder !== 0) {
                        const paddingCount = 4 - remainder;
                        for (let i = 0; i < paddingCount; i++) {
                          paddedProducts.push(null as any);
                        }
                      }
                      return paddedProducts.map((product, index) => {
                        if (!product) {
                          return <div key={`empty-${index}`} className="border border-transparent p-4"></div>;
                        }
                        return (
                          <div 
                            key={product.id}
                            onClick={() => {
                              updateData({ selectedProduct: product });
                              setTimeout(() => {
                                nextButtonRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                              }, 100);
                            }}
                            className={`
                              border rounded-xl p-4 cursor-pointer transition-all duration-300 flex flex-col relative
                              ${data.selectedProduct?.id === product.id ? 'border-brand-blue ring-2 ring-brand-blue ring-opacity-50 shadow-lg' : 'border-gray-200 hover:shadow-md hover:border-brand-blue/50'}
                            `}
                          >
                            <div className="bg-gray-100 rounded-lg h-32 mb-4 overflow-hidden relative group">
                               <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                               {product.name.includes('Perfera') && (
                                 <div className="absolute top-0 right-0 bg-brand-blue text-white text-[10px] px-2 py-1 uppercase font-bold">Populaire</div>
                               )}
                               <div className="absolute bottom-0 left-0 bg-black/50 text-white text-[10px] px-2 py-1 w-full text-center backdrop-blur-sm">
                                  {product.series}
                               </div>
                            </div>
                            <h3 className="font-bold text-slate-800 text-center text-lg leading-tight">{product.name}</h3>
                            
                            <div className="flex justify-center items-center gap-1 my-2">
                              <span className="text-xs font-bold px-2 py-0.5 bg-green-100 text-green-700 rounded-full border border-green-200">
                                {product.energyLabel}
                              </span>
                               <div className="flex text-yellow-400">
                                 {[...Array(5)].map((_, i) => (
                                   <svg key={i} className={`w-3 h-3 ${i < product.stars ? 'fill-current' : 'text-gray-200'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                                 ))}
                               </div>
                            </div>

                            {product.dimensions && (
                               <p className="text-xs text-center text-slate-400 mb-2 flex items-center justify-center gap-1">
                                 <Ruler size={12}/> {product.dimensions}
                               </p>
                            )}

                            <div className="text-center text-brand-blue font-bold mb-3 text-lg">
                              {product.priceStart > 0 ? `${product.priceStart} €*` : 'Sur devis'}
                            </div>
                            
                            <div className="mt-auto space-y-2">
                              <ul className="text-[10px] text-slate-600 space-y-1">
                                {product.features.map((f, i) => (
                                   <li key={i} className="flex items-start gap-1">
                                     <CheckCircle size={10} className="text-brand-blue shrink-0 mt-0.5"/> 
                                     <span className="leading-tight">{f}</span>
                                   </li>
                                ))}
                              </ul>
                              <button className={`w-full py-2 rounded text-xs font-bold uppercase transition-colors mt-3 ${data.selectedProduct?.id === product.id ? 'bg-brand-blue text-white shadow-md' : 'bg-gray-100 text-slate-600 group-hover:bg-brand-blue/10'}`}>
                                {data.selectedProduct?.id === product.id ? 'Sélectionné' : 'Choisir ce modèle'}
                              </button>
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>
                )}
                
                {data.rooms === 'multiple' && (
                  <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
                     <p className="font-bold flex items-center gap-2 mb-1"><Info size={16}/> Information Multi-Split</p>
                     <p>
                       Puisque vous avez sélectionné "Plusieurs pièces", votre installation comprendra un groupe extérieur Multi-Split adapté (Ex: Daikin MXM-N, Mitsubishi MXZ-F) 
                       capable de relier toutes vos unités intérieures. Le dimensionnement exact sera confirmé lors du devis technique.
                     </p>
                  </div>
                )}

                <p className="text-center text-xs text-gray-400 mt-6">*Prix estimatif matériel hors pose. TVA réduite applicable selon éligibilité.</p>
                
                <div className="mt-6 flex justify-between max-w-full mx-auto w-full">
                  <Button variant="ghost" onClick={goBack}><ArrowLeft size={16}/> Retour</Button>
                  <Button 
                    ref={nextButtonRef}
                    disabled={!data.selectedProduct} 
                    onClick={() => nextStep()}
                    className={`transition-all duration-300 ${data.selectedProduct ? 'ring-4 ring-brand-blue/30 scale-105' : ''}`}
                  >
                    Suivant <ArrowRight size={16}/>
                  </Button>
                </div>
             </StepLayout>
          )}

           {/* --- STEP: P1_SUMMARY --- */}
          {step === 'P1_SUMMARY' && (
             <StepLayout 
                title="Votre solution idéale est prête !" 
                subtitle="Découvrez le détail de la machine sélectionnée et contactez-nous pour finaliser votre projet."
             >
                <div className="flex flex-col items-center max-w-4xl mx-auto">
                   
                   {/* Summary Card */}
                   <div className="bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden w-full mb-6">
                      <div className="bg-brand-blue p-3 text-white text-center">
                         <h3 className="font-bold text-lg">Votre Sélection</h3>
                      </div>
                      <div className="p-4 md:p-6 flex flex-col md:flex-row items-center gap-6">
                         {data.selectedProduct && (
                            <div className="flex flex-col items-center flex-shrink-0 w-full md:w-1/2">
                               <img src={data.selectedProduct.image} className="w-full max-w-xs h-auto object-cover rounded mb-4" alt="Product"/>
                               <h4 className="text-xl font-bold text-brand-dark text-center">{data.selectedProduct.name}</h4>
                               <span className="text-sm text-slate-500 text-center">{data.selectedProduct.series}</span>
                            </div>
                         )}
                         <div className="w-full md:w-1/2 space-y-4 text-sm md:text-base text-slate-600">
                            <div className="flex justify-between border-b border-gray-100 pb-2">
                               <span>Besoin:</span>
                               <span className="font-medium text-slate-900">{data.need === 'both' ? 'Chauffage & Clim' : data.need === 'heating' ? 'Chauffage' : 'Climatisation'}</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-100 pb-2">
                               <span>Pièces:</span>
                               <span className="font-medium text-slate-900">{data.rooms === '1' ? '1 Pièce' : `${data.roomCount} pièces`}</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-100 pb-2">
                               <span>Type:</span>
                               <span className="font-medium text-slate-900">
                                {data.unitType === 'wall' ? 'Mural' : 
                                 data.unitType === 'console' ? 'Console' : 'Gainable'}
                               </span>
                            </div>
                            <div className="flex justify-between border-b border-gray-100 pb-2">
                               <span>Surface totale:</span>
                               <span className="font-medium text-slate-900">
                                 {data.roomDetails.reduce((acc, r) => acc + r.surface, 0)} m²
                               </span>
                            </div>
                         </div>
                      </div>
                   </div>

                   <div className="w-full bg-slate-50 p-4 md:p-6 rounded-xl border border-gray-100 text-center">
                      <h3 className="text-xl font-bold text-slate-800 mb-2">Prêt à concrétiser votre projet ?</h3>
                      <p className="text-sm text-slate-600 mb-4">Pour obtenir un devis précis, valider la faisabilité technique et planifier l'installation, prenez contact avec notre équipe d'experts.</p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4">
                        <Button variant="ghost" onClick={goBack} className="w-full sm:w-auto text-base px-6 py-3">
                          <ArrowLeft className="w-5 h-5 mr-2" /> Retour
                        </Button>
                        <Button onClick={() => window.location.href = 'https://www.clim34.fr/mieux-nous-connaitre/contactez-nous.html'} className="w-full sm:w-auto text-base px-6 py-3">
                          <Mail className="w-5 h-5 mr-2" /> Demander un devis
                        </Button>
                      </div>
                   </div>
                </div>
             </StepLayout>
          )}

        </div>

      </main>
    </div>
  );
}