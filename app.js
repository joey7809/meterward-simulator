/**
 * MeterWard FinOps Guard — Interactive Live Web Simulator (v2.5.0)
 * Vanilla ES6 • Zero external dependencies • Strict CSP (connect-src 'none')
 * Calibrated to Salesforce 2026 Official Flex Credits Rate Card:
 *   USD 500 per 100,000 Flex Credits = USD 0.005 / credit
 *   Standard Action: 20 credits (USD 0.10) | Voice: 30 credits (USD 0.15)
 *   Sandbox: 16 credits (USD 0.08)         | 10x Trap: USD 0.01 (2 cr) -> USD 0.10 (20 cr)
 */

(function () {
  'use strict';

  /* ==========================================================================
     OFFICIAL RATE CARD CONSTANTS (SALESFORCE 2026)
     ========================================================================== */
  const RATE = Object.freeze({
    USD_PER_CREDIT: 0.005,        // USD 500 / 100,000 Flex Credits
    CREDITS_STANDARD: 20,         // USD 0.10 / action
    CREDITS_VOICE: 30,            // USD 0.15 / spoken turn
    CREDITS_SANDBOX: 16,          // USD 0.08 / sandbox test action
    CREDITS_SIMPLE_PROMPT: 2,     // USD 0.01 / legacy or basic prompt step
    MULESOFT_MONTHLY_USD: 2000,   // USD 2,000/mo baseline Agent Fabric
    METERWARD_STARTER_ANNUAL_USD: 5090, // USD 499/mo billed annually
    METERWARD_PRO_ANNUAL_USD: 15000     // USD 1,250/mo billed annually
  });

  /* ==========================================================================
     BILINGUAL I18N DICTIONARY (ES / EN)
     ========================================================================== */
  const I18N = {
    es: {
      trustBadge: '100% Nativo en Salesforce 2GP • 0 Bytes Salen de tu Org • Sin Bloqueo SOC 2',
      rateCardLabel: 'Tarifario 2026:',
      rateCardDetails: 'USD 500 / 100k cr (USD 0.005) • 20 cr = USD 0.10 • Voz 30 cr = USD 0.15 • Sandbox 16 cr',
      brandSubtitle: 'Firewall FinOps Independiente para Agentforce y Data 360, Gate CI/CD Pre-Deploy y Auditor de Facturas',
      ctaGuidedTour: 'Tour Ejecutivo 60s',
      ctaScannerBtn: 'Escáner de Fugas 60s (MIT)',
      tab1Title: 'Bill-Shock y Bucle Runaway',
      tab2Title: 'Lab Circuit-Breaker 3 Capas',
      tab3Title: 'CI/CD Credit-Diff y Sandbox',
      tab4Title: 'Chargeback CFO y Disputas',
      tab5Title: 'ROI CFO y Competencia',
      roiTag: 'ROI',
      liveTag: 'EN VIVO',
      tourNext: 'Siguiente Paso ->',
      tourFinish: 'Finalizar Tour',
      tourStop: 'Salir del Tour',
      valPill1Num: '3 min',
      valPill1: 'Configuración • Subflow Preconstruido • Sin MuleSoft',
      valPill2: 'Tope Duro • 0 Flex Credits Extra',
      valPill3: 'Visibilidad Sandbox Ciega',
      valPill4Num: '<30 días',
      valPill4: 'Retorno CFO Típico',
      sfToastTitle: 'Alerta Nativa de Salesforce Enviada',
      sfToastMsg: '🔔 Notificación Campana Salesforce + Correo Admin enviados vía Messaging.CustomNotification — 0 callouts HTTP, exento BYO-DAST',
      sfToastDismissAria: 'Cerrar alerta nativa de Salesforce',

      archTitle: 'Destacados de Arquitectura Salesforce 2GP Zero-Touch v2.5.0',
      archSub: 'Diseñado para activación administrativa en 3 minutos, cero código Apex repetitivo y 100% exención BYO-DAST en AppExchange (0 callouts HTTP).',
      arch1Title: 'Subflow Preconstruido Arrastrar y Soltar',
      arch1Desc: 'Arrastra directamente en Flow Builder para activar protección presupuestal Capa 1 en <50 ms — sin programar wrappers Apex.',
      arch2Title: 'Configuración Automática Post-Instalación',
      arch2Desc: 'Inicializa automáticamente presupuestos seguros en modo Observe-Only, partición Platform Cache, retención nocturna y pestaña Lightning al instalar el paquete.',
      arch3Title: 'Alertas Nativas Campana y Correo (Zero-Egress)',
      arch3Desc: 'Notificación instantánea en Campana Lightning de Salesforce + Correo Admin vía FinOpsAlertDispatcher con 0 callouts HTTP (exento BYO-DAST).',
      arch4Title: 'Watchdog Zero-Touch Cada 15 Minutos',
      arch4Desc: 'Detecta incluso agentes sin wrapper cuyo Flow olvidó checkBudget(), disparando Capa 2 en modo Armado o alertando en modo Observe-Only.',

      roiHeading: 'Caso de Negocio CFO, Calculadora de Retorno y Comparativa Competitiva',
      roiSubheading: 'Cuantifica el ahorro anual exacto, el riesgo evitado y los días de retorno para tu org Salesforce — y exporta un Memo de Aprobación CFO/Junta en 1 clic.',
      roiExportMemo: 'Exportar Memo Aprobación CFO (PDF)',
      roiInputsTitle: 'Perfil de Tu Org Salesforce',
      roiLblActions: 'Acciones Agentforce / Mes (Prod)',
      roiLblSandbox: 'Proporción Sandbox QA (16 cr, ciego en DW)',
      roiLblVoice: 'Proporción Acciones Voz (30 cr vs 20 cr)',
      roiLblIncidents: 'Incidentes Runaway Evitados / Año',
      roiInc0: '0 — Solo Ahorro Operativo',
      roiInc1: '1 Bucle / año (USD 28k P95)',
      roiInc2: '2 Bucles Mayores / año',
      roiLblTier: 'Plan MeterWard',
      roiTierStarter: 'Starter — USD 5,090 / año',
      roiTierPro: 'Pro Suite — USD 15,000 / año',
      roiTierSi: 'SI 5 Orgs — USD 42,000 / año',
      roiKpiMultiple: 'Retorno Neto Anual (ROI)',
      roiKpiPayback: 'Período de Retorno (Payback)',
      roiKpiDirect: 'Ahorro Operativo Directo (-18%)',
      roiKpiTotal: 'Valor Total Protegido / Año',
      compTitle: 'Benchmark Competitivo Independiente (Comparativa Honesta)',
      compSub: 'Por qué VPs de Salesforce, Arquitectos y SIs Boutique eligen MeterWard en lugar de alertas pasivas o pagar USD 24,000+/año por MuleSoft.',
      compColCap: 'Capacidad FinOps',
      compColDiy: 'Flows / Scripts DIY',

      simHeading: 'Simulador de Bill-Shock y Bucle Runaway (En Vivo)',
      simSubheading: 'Compara en tiempo real cómo Salesforce Digital Wallet factura overages en mora sin freno duro vs. el Circuit-Breaker 2GP de MeterWard deteniendo la fuga automáticamente.',
      presetsLabel: 'Escenarios reales:',
      presetCxi: 'Incidente Real r/salesforce CXI (6.2M cr)',
      presetPrompt: 'Bucle Nocturno Prompt Builder',
      presetMidmarket: 'Flota Mid-Market (6 Agentes)',
      btnPlay: 'Iniciar Simulación',
      btnPause: 'Pausar',
      btnTriggerLoop: 'Disparar Bucle Runaway',
      btnReset: 'Reiniciar',
      simWindow: 'Ventana Operativa (72h):',
      loopIdle: 'Tráfico Normal',
      loopActive: 'BUCLE RUNAWAY ACTIVO',
      simParamsTitle: 'Parámetros de la Org Salesforce',
      lblAgents: 'Agentes Agentforce Activos',
      lblActionsHr: 'Acciones Base / Hora',
      lblVoiceMix: 'Mix Voz (30 cr vs 20 cr Std)',
      lblSandboxMix: 'Tráfico Sandbox QA (16 cr, ciego en DW)',
      lblPool: 'Pool Prepago Mensual (Flex Credits)',
      lblHardCap: 'Tope Duro MeterWard (Hard Cap 72h)',
      lblTrap10x: 'Trampa 10x Flow / Trigger Activa',
      lblTrap10xSub: 'Escala pasos USD 0.01 (2 cr) -> USD 0.10 (20 cr) en cascada',
      unguardedEyebrow: 'ORG SIN FINOPS GUARD',
      unguardedTitle: 'Digital Wallet Pasivo',
      guardedEyebrow: 'ORG CON METERWARD FINOPS GUARD (2GP)',
      guardedTitle: 'Circuit-Breaker Activo',
      kpiCreditsBurned: 'Flex Credits Quemados',
      kpiTotalCost: 'Costo Acumulado',
      kpiOverage: 'Overage en Mora (Sin Tope Duro):',
      kpiSandboxBlind: 'Gasto Sandbox Ciego (16 cr):',
      kpiCreditsCapped: 'Flex Credits (Con Freno)',
      kpiGuardedCost: 'Costo Protegido',
      kpiLiveSaved: 'Ahorro en Vivo vs Bill-Shock:',
      zeroExtraCr: '0 Flex Credits extra usados por MeterWard',
      chartBurnTitle: 'Curva de Burn Rate Acumulado (USD y Flex Credits — 72 Horas)',
      chartBurnSub: 'Pasa el cursor sobre la gráfica para inspeccionar cada hora exacta y el punto de disparo del Circuit-Breaker.',
      legUnguarded: 'Sin FinOps Guard',
      legGuarded: 'Con MeterWard Guard',
      legPool: 'Pool Prepago',
      legCap: 'Tope Duro MeterWard',

      labHeading: 'Lab de Latencia Circuit-Breaker 3 Capas (Arquitectura Honesta)',
      labSubheading: 'Sin promesas falsas de "<1s universal". Inyecta un pico real de tráfico y compara las latencias verificadas en Salesforce: Digital Wallet (horas) vs STDM (minutos) vs MeterWard Capas 1, 2, Watchdog Zero-Touch 15m y Alertas Nativas (0 Flex Credits extra).',
      labScenCustom: 'Tormenta Flow / Invocable Custom',
      labScenNative: 'Bucle Bot Nativo Sin Wrapper',
      labScenWatchdog: 'Agente Sin Wrapper (Watchdog Zero-Touch 15m)',
      labScenCascade: 'Cascada Bulk Data Loader + 10x',
      labPolicyMode: 'Modo de Ejecución',
      labModeArmed: 'Armado (Corte Auto)',
      labModeObserve: 'Observe-Only (Alerta)',
      labSpikeRate: 'Intensidad del Pico (Acciones / seg)',
      labActionCost: 'Tipo de Acción Impactada',
      optStd: 'Agentforce Estándar (20 cr = USD 0.10)',
      optVoice: 'Agentforce Voz (30 cr = USD 0.15)',
      optTrap: 'Trampa 10x Flow/Trigger (20 cr escalados)',
      btnInjectSpike: 'Inyectar Pico de Tráfico',
      labBannerTitle: 'Listo para inyectar pico:',
      labBannerIdle: 'Presiona "Inyectar Pico de Tráfico" para ver exactamente cuántos créditos se fugan antes de cada mecanismo de control.',
      labRaceTitle: 'Carrera de Detección y Freno — 5 Capas Comparadas',
      labScaleNote: 'Escala temporal logarítmica (ms -> seg -> min -> horas)',
      laneDwTitle: 'Salesforce Digital Wallet (Nativo)',
      laneStdmTitle: 'Agentforce Observability / STDM (Nativo)',
      laneL1Title: 'MeterWard Capa 1 — Wrapper SDK / Subflow Guardrail',
      laneL1Badge: '<50 ms • 0 cr extra',
      laneL2Title: 'MeterWard Capa 2 — Bot Kill-Switch Autónomo + Watchdog 15m',
      laneL2Badge: '~1–3 s / 15m • 0 cr extra',
      laneL3Title: 'MeterWard Capa 3 — Conciliación Forense Diaria',
      laneL3Badge: 'Diario • 0 cr extra',
      laneNoHardStop: 'SIN TOPE DURO',
      laneTelemetryOnly: 'SOLO TELEMETRÍA',
      laneDwDesc: 'Latencia: 2h–24h pipeline • Solo alerta pasiva (50/80/100%) • Ciego en Sandboxes',
      laneStdmDesc: 'Latencia: ~5 min refresh • Trazas de calidad/RAG/latencia • CERO límite financiero duro',
      laneL1Desc: 'MeterWard_Budget_Check_Subflow / FinOpsGuardrailService.checkBudget() • Platform Cache gratuito 3MB (local.FinOpsGuard)',
      laneL2Desc: 'FinOpsAnomalyWatchdogScheduler (Watchdog 15m) -> FinOps_Circuit_Trip__e -> AgentKillSwitchQueueable -> BotVersionActivation (InActive)',
      laneL3Desc: 'DigitalWalletTelemetryService • sfsqlquery sobre TenantEnrichedUsageEvent__dll + computeConsumption',
      pipeTitle: 'Flujo de Ejecución On-Platform 2GP (Sin Callouts Externos)',
      pipeNode2: 'Agregación async sin UNABLE_TO_LOCK_ROW',
      pipeNode3: 'Disparo desacoplado sin MIXED_DML_OPERATION',
      pipeNode5Title: 'FinOpsAlertDispatcher + Auditoría + Capa 3',
      honestyTitle: 'Nota de Honestidad Técnica (Anti-Humo vs MuleSoft USD 2,000+/mes):',
      honestyBody: 'El corte <50ms aplica a Flows/Apex protegidos con MeterWard_Budget_Check_Subflow o nuestro SDK Guardrail. Incluso si un desarrollador olvida Capa 1 en un agente, FinOpsAnomalyWatchdogScheduler detecta anomalías sin wrapper cada 15 minutos, disparando Capa 2 en modo Armado (o enviando Campana Salesforce + Correo Admin en modo Observe-Only) — 0 callouts HTTP, exento BYO-DAST.',
      traceTitle: 'Consola de Traza Milisegundo a Milisegundo',

      cicdHeading: 'Estimador CI/CD Credit-Diff y Sandbox Pre-Deploy',
      cicdSubheading: 'Foso #1 Anti-Sherlocking: Digital Wallet es 100% ciego en Sandboxes (que sí queman 16 Flex Credits/acción). Bloquea PRs con trampas 10x y bucles Queueable antes de llegar a producción.',
      pr418Chip: 'PR #418 (Trampa Flow 10x)',
      pr422Chip: 'PR #422 (Bucle Queueable)',
      pr431Chip: 'PR #431 (Data 360 Ocioso)',
      pr439Chip: 'PR #439 (Protegido PASS)',
      prCustomChip: 'PR Personalizado',
      prParamsTitle: 'Parámetros del Pull Request (What-If en Vivo)',
      prInvocations: 'Invocaciones Estimadas / Mes (Prod)',
      prSandboxRuns: 'Ejecuciones QA en Sandbox / Mes (16 cr)',
      prActionType: 'Tipo de Acción Base en PR',
      prOptPrompt: 'Prompt / Flow Simple (2 cr = USD 0.01)',
      prOptStd: 'Acción Estándar Agentforce (20 cr = USD 0.10)',
      prOptVoice: 'Turno Voz Agentforce (30 cr = USD 0.15)',
      prTrapToggle: 'Trampa 10x Flow/Trigger Detectada',
      prTrapSub: 'Escala automatización USD 0.01 -> USD 0.10 sin filtro ISCHANGED()',
      prLoopToggle: 'Riesgo de Bucle Queueable / Recursión',
      prLoopSub: 'Re-encolado sin tope o bucle en Flow sobre Prompt Builder',
      prWrappedToggle: 'Envuelto con FinOpsGuardrailService',
      prWrappedSub: 'Incluye checkBudget() (<50ms) + filtro determinista',
      prKpiProd: 'Costo Mensual Prod (20/30 cr)',
      prKpiSandbox: 'Costo Mensual Sandbox (16 cr)',
      prKpiAnnual: 'Impacto Anual Combinado',
      prRateNote: 'Tarifario 2026 (USD 0.005/cr)',
      prKpiSavings: 'Ahorro con Remediación MeterWard',
      prSavingsSub: 'Pre-filtro + Wrapper Guardrail',
      prFindingsTitle: 'Hallazgos del Motor Estático (cicd-credit-diff.mjs)',
      prDiffTitle: 'Remediación Exacta Recomendada (Diff)',
      prBotTitle: 'Vista Previa del Comentario Automático en GitHub / Gearset / Copado',
      btnCopyMd: 'Copiar Markdown PR',

      cfoHeading: 'Chargeback CFO, Optimizador Contractual y Paquete de Disputa',
      cfoSubheading: 'Prorrateo real por centro de costos ERP/FOCUS, comparador independiente Flex vs Profile Pricing vs AELA vs MuleSoft, detector de anomalías de facturación (patrón Mar–Jul 2026) y exportación contable/forense 1-clic.',
      btnExportCsv: 'Descargar CSV Contable',
      btnExportDisputeCsv: 'CSV Evidencia Disputa',
      btnPrintReport: 'Reporte Forense PDF / Imprimir',
      cfoKpiCr: 'Consumo Mensual Total',
      cfoKpiMo: 'Gasto Mensual (Tarifario)',
      cfoKpiYr: 'Run-Rate Anual Proyectado',
      cfoKpiOver: 'Departamentos Sobre Presupuesto',
      cfoMatrixTitle: 'Matriz Editable de Chargeback por Departamento (ERP / NetSuite / SAP / FOCUS)',
      cfoMatrixSub: 'Edita volúmenes de acciones Estándar (20 cr), Voz (30 cr), Sandbox (16 cr) o Presupuestos y observa el recálculo instantáneo en toda la suite.',
      btnResetDefaults: 'Restaurar Valores',
      thDept: 'Departamento / BU',
      thGl: 'Código GL',
      thStd: 'Acciones Std (20 cr)',
      thVoice: 'Acciones Voz (30 cr)',
      thSbx: 'Sandbox QA (16 cr)',
      thBudget: 'Presupuesto/Mes (USD)',
      thTotCr: 'Flex Credits',
      thTotUsd: 'Costo/Mes (USD)',
      thVar: 'Desviación',
      optTitle: 'Optimizador Contractual en Vivo (4 Modelos Salesforce 2026)',
      optSub: 'Compara tu demanda real anual contra Flex Credits PayGo, Profile/Seat Pricing, AELA y MuleSoft Agent Fabric (USD 2,000+/mes).',
      optSeats: 'Usuarios / Asientos Agentforce',
      optDiscount: 'Descuento Order Form (%)',
      optSeatTier: 'Tarifa Profile / Seat Pricing',
      optSeat125: 'Employee Add-on (USD 125 / usr / mes)',
      optSeat250: 'Hybrid Profile Tier (USD 250 / usr / mes)',
      optSeat550: 'Agentforce 1 Edition (USD 550 / usr / mes)',
      optAelaFloor: 'Compromiso Mínimo AELA',
      optAela250: 'Mid-Market AELA (USD 250,000 / año)',
      optAela500: 'Enterprise AELA (USD 500,000 / año)',
      anomTitle: 'Detector Forense de Anomalías de Facturación (Patrón Regresión Mar–Jul 2026)',
      anomSub: 'Cruce independiente entre telemetría verificada (TenantEnrichedUsageEvent__dll) y líneas facturadas en Salesforce Order Form. Selecciona hallazgos para tu Paquete de Disputa.',
      disputeRecoverable: 'Reclamo Recuperable Seleccionado:',
      thSel: 'Sel',
      thPeriod: 'Período',
      thCategory: 'Categoría / Hallazgo Forense',
      thVerified: 'Verificado (cr)',
      thBilled: 'Facturado (cr)',
      thDeltaUsd: 'Sobrecargo (USD)',
      thSeverity: 'Severidad',
      anomChartTitle: 'Telemetría Verificada vs Factura Salesforce (Mar–Jul 2026)',

      footerTrust: 'Arquitectura Zero-Egress: Cero Remote Site Settings • Cero Named Credentials salientes • Cero almacenamiento externo • Herencia total SOC 2 / ISO 27001 / Salesforce Shield.',
      footerDisclaimer: 'Simulador interactivo calibrado al Tarifario público Salesforce 2026 (USD 500 por 100,000 Flex Credits). Ejecución 100% local en navegador (CSP connect-src: none).',
      footerLegal: 'MeterWard — una división de Clock & Comet Studio LLC. Software independiente diseñado para Salesforce; no afiliado, patrocinado ni respaldado por Salesforce, Inc.',
      footerCtaTitle: '¿Quieres auditar tu propia org en 60 segundos a costo USD 0?',
      footerCtaSub: 'Ejecuta localmente nuestro escáner Open-Source MIT (solo lectura, cero acceso externo).',
      footerCtaBtn: 'Abrir Escáner de Fugas 60s',
      scanBadge: 'MIT OPEN-SOURCE • ZERO-EGRESS • USD 0',
      scanModalTitle: 'Escáner Open-Source de Fugas de Créditos (60s)',
      scanModalIntro: 'Audita cualquier org Salesforce o repositorio SFDX sin dar credenciales a terceros. Detecta agentes sin guardrail, trampas 10x en Flows/Triggers, alertas Digital Wallet apagadas y Data Streams ociosos.',
      scanTabCli: 'CLI Node.js (sf-credit-leak-scanner.mjs)',
      scanTabApex: 'Apex Solo Lectura (Developer Console)',
      btnCopyCmd: 'Copiar Comandos',
      btnRunLiveDemo: 'Ejecutar --demo aquí (2s)',
      btnCopyApex: 'Copiar Snippet Apex',
      trustChip1: '0 Remote Site Settings',
      trustChip2: '0 Named Credentials',
      trustChip3: '0 APIs Externas',
      trustChip4: 'Listo para Code Analyzer v5',
      disputeBadge: 'PAQUETE FORENSE • CONCILIACIÓN ORDER FORM',
      disputeModalTitle: 'Reporte Forense de Disputa de Factura (Vista Imprimible / PDF)',
      memoBadge: 'MEMO EJECUTIVO CFO • APROBACIÓN INFOSEC Y FINANZAS',
      memoModalTitle: 'Memo de Aprobación CFO y Junta Directiva (Vista Imprimible / PDF)',
      btnPrintPdf: 'Imprimir / Guardar PDF'
    },
    en: {
      trustBadge: '100% On-Platform Salesforce 2GP • 0 Bytes Leave Your Org • Zero SOC 2 Blocker',
      rateCardLabel: '2026 Rate Card:',
      rateCardDetails: 'USD 500 / 100k cr (USD 0.005) • 20 cr = USD 0.10 • Voice 30 cr = USD 0.15 • Sandbox 16 cr',
      brandSubtitle: 'Independent Agentforce & Data 360 FinOps Firewall, Pre-Deploy CI/CD Gate & Billing Auditor',
      ctaGuidedTour: '60s Executive Tour',
      ctaScannerBtn: '60s Credit Leak Scanner (MIT)',
      tab1Title: 'Bill-Shock & Runaway Loop',
      tab2Title: '3-Layer Circuit-Breaker Lab',
      tab3Title: 'CI/CD Credit-Diff & Sandbox',
      tab4Title: 'CFO Chargeback & Dispute Pack',
      tab5Title: 'CFO ROI & vs. Competitors',
      roiTag: 'ROI',
      liveTag: 'LIVE',
      tourNext: 'Next Step ->',
      tourFinish: 'Finish Tour',
      tourStop: 'Exit Tour',
      valPill1Num: '3 min',
      valPill1: 'Setup • Prebuilt Subflow • No MuleSoft',
      valPill2: 'Hard Cap • 0 Extra Flex Credits',
      valPill3: 'Blind Sandbox Leak Visibility',
      valPill4Num: '<30 days',
      valPill4: 'Typical CFO Payback Period',
      sfToastTitle: 'Native Salesforce Alert Dispatched',
      sfToastMsg: '🔔 Salesforce Bell Notification + Admin Email dispatched via Messaging.CustomNotification — 0 HTTP callouts, BYO-DAST exempt',
      sfToastDismissAria: 'Dismiss Salesforce alert',

      archTitle: 'v2.5.0 Zero-Touch Salesforce 2GP Architecture Highlights',
      archSub: 'Built for 3-minute admin activation, zero Apex boilerplate, and 100% AppExchange BYO-DAST exemption (0 HTTP callouts).',
      arch1Title: 'Prebuilt Drag-and-Drop Subflow',
      arch1Desc: 'Drop directly into any Flow Builder canvas for instant <50ms Layer 1 budget protection — no custom Apex wrappers required.',
      arch2Title: 'Automatic Post-Install Setup',
      arch2Desc: 'Auto-seeds safe Observe-Only budgets, Platform Cache partition, retention schedule, and Lightning tab right upon package install.',
      arch3Title: 'Native Bell & Email Alerts (Zero-Egress)',
      arch3Desc: 'Instant Salesforce Lightning Bell notification + Admin Email via FinOpsAlertDispatcher with 0 HTTP callouts (BYO-DAST exempt).',
      arch4Title: 'Zero-Touch 15-Min Watchdog',
      arch4Desc: 'Catches even unwrapped agents whose Flow forgot checkBudget(), auto-tripping Layer 2 in Armed mode or alerting in Observe-Only.',

      roiHeading: 'CFO Business Case, Payback Calculator & Competitive Benchmark',
      roiSubheading: 'Quantify exact annual savings, runaway-incident protection, and payback days for your Salesforce org — then export a 1-page CFO/Board Approval Memo in 1 click.',
      roiExportMemo: 'Export CFO Approval Memo (PDF)',
      roiInputsTitle: 'Your Salesforce Org Profile',
      roiLblActions: 'Monthly Agentforce Actions (Prod)',
      roiLblSandbox: 'Sandbox QA Share (16 cr, DW Blind)',
      roiLblVoice: 'Voice Action Share (30 cr vs 20 cr)',
      roiLblIncidents: 'Prevented Runaway Incidents / Year',
      roiInc0: '0 — Waste Cut Only',
      roiInc1: '1 Loop / yr (USD 28k P95)',
      roiInc2: '2 Major Loops / yr',
      roiLblTier: 'MeterWard Plan Tier',
      roiTierStarter: 'Starter — USD 5,090 / yr',
      roiTierPro: 'Pro Suite — USD 15,000 / yr',
      roiTierSi: 'SI 5-Org Pod — USD 42,000 / yr',
      roiKpiMultiple: 'Net Annual ROI Multiple',
      roiKpiPayback: 'Payback Period',
      roiKpiDirect: 'Direct Annual Waste Cut (-18%)',
      roiKpiTotal: 'Total Annual Protected Value',
      compTitle: 'Independent Competitive Benchmark (Honest Feature Comparison)',
      compSub: 'Why Mid-Market Salesforce VPs, Architects, and SI Boutiques deploy MeterWard instead of waiting on passive alerts or paying USD 24,000+/yr for MuleSoft.',
      compColCap: 'FinOps Capability',
      compColDiy: 'DIY Flows / Scripts',

      simHeading: 'Bill-Shock & Runaway Loop Simulator (Live)',
      simSubheading: 'Compare side-by-side how Salesforce Digital Wallet bills unguarded overages in arrears vs. MeterWard 2GP Circuit-Breaker automatically stopping runaway credit burn.',
      presetsLabel: 'Real-World Presets:',
      presetCxi: 'Real r/salesforce CXI Incident (6.2M cr)',
      presetPrompt: 'Overnight Prompt Builder Loop',
      presetMidmarket: 'Mid-Market Fleet (6 Agents)',
      btnPlay: 'Play Simulation',
      btnPause: 'Pause',
      btnTriggerLoop: 'Trigger Runaway Loop',
      btnReset: 'Reset',
      simWindow: 'Operational Window (72h):',
      loopIdle: 'Normal Traffic',
      loopActive: 'RUNAWAY LOOP ACTIVE',
      simParamsTitle: 'Salesforce Org Parameters',
      lblAgents: 'Active Agentforce Agents',
      lblActionsHr: 'Baseline Actions / Hour',
      lblVoiceMix: 'Voice Mix (30 cr vs 20 cr Std)',
      lblSandboxMix: 'Sandbox QA Load (16 cr, DW blind)',
      lblPool: 'Monthly Prepaid Pool (Flex Credits)',
      lblHardCap: 'MeterWard Hard Spend Cap (72h)',
      lblTrap10x: '10x Flow / Trigger Trap Active',
      lblTrap10xSub: 'Escalates USD 0.01 (2 cr) -> USD 0.10 (20 cr) automation cascades',
      unguardedEyebrow: 'ORG WITHOUT FINOPS GUARD',
      unguardedTitle: 'Passive Digital Wallet',
      guardedEyebrow: 'ORG WITH METERWARD FINOPS GUARD (2GP)',
      guardedTitle: 'Active Circuit-Breaker',
      kpiCreditsBurned: 'Flex Credits Burned',
      kpiTotalCost: 'Cumulative Cost',
      kpiOverage: 'Arrears Overage (No Hard Stop):',
      kpiSandboxBlind: 'Blind Sandbox Burn (16 cr):',
      kpiCreditsCapped: 'Flex Credits (Hard Capped)',
      kpiGuardedCost: 'Protected Spend',
      kpiLiveSaved: 'Live Savings vs Bill-Shock:',
      zeroExtraCr: '0 extra Flex Credits consumed by MeterWard',
      chartBurnTitle: 'Cumulative Burn-Rate Curve (USD & Flex Credits — 72 Hours)',
      chartBurnSub: 'Hover over the chart to inspect exact hourly burn and the Circuit-Breaker trip marker.',
      legUnguarded: 'No FinOps Guard',
      legGuarded: 'With MeterWard Guard',
      legPool: 'Prepaid Pool',
      legCap: 'MeterWard Hard Cap',

      labHeading: '3-Layer Circuit-Breaker Latency Lab (Honest Architecture)',
      labSubheading: 'No fake "<1s universal kill-switch" claims. Inject a real traffic burst and compare verified Salesforce latencies: Digital Wallet (hours) vs STDM (minutes) vs MeterWard Layers 1, 2, 15-Min Zero-Touch Watchdog & Native Bell/Email Alerts (0 extra Flex Credits).',
      labScenCustom: 'Custom Flow / Invocable Storm',
      labScenNative: 'Unwrapped Native Bot Loop',
      labScenWatchdog: 'Unwrapped Agent (Zero-Touch 15m Watchdog)',
      labScenCascade: 'Bulk Data Loader + 10x Cascade',
      labPolicyMode: 'Enforcement Mode',
      labModeArmed: 'Armed (Auto-Trip)',
      labModeObserve: 'Observe-Only (Alert)',
      labSpikeRate: 'Spike Intensity (Actions / sec)',
      labActionCost: 'Impacted Action Type',
      optStd: 'Agentforce Standard (20 cr = USD 0.10)',
      optVoice: 'Agentforce Voice (30 cr = USD 0.15)',
      optTrap: '10x Flow/Trigger Trap (20 cr escalated)',
      btnInjectSpike: 'Inject Traffic Spike',
      labBannerTitle: 'Ready to inject burst:',
      labBannerIdle: 'Click "Inject Traffic Spike" to watch exact leaked credits across all 5 detection and cutoff layers.',
      labRaceTitle: 'Detection & Cutoff Race — 5 Layers Compared',
      labScaleNote: 'Logarithmic time scale (ms -> sec -> min -> hours)',
      laneDwTitle: 'Salesforce Digital Wallet (Native)',
      laneStdmTitle: 'Agentforce Observability / STDM (Native)',
      laneL1Title: 'MeterWard Layer 1 — SDK / Subflow Guardrail Wrapper',
      laneL1Badge: '<50 ms • 0 extra cr',
      laneL2Title: 'MeterWard Layer 2 — Autonomous Bot Kill-Switch + 15m Watchdog',
      laneL2Badge: '~1–3 s / 15m • 0 extra cr',
      laneL3Title: 'MeterWard Layer 3 — Daily Forensic Reconciliation',
      laneL3Badge: 'Daily • 0 extra cr',
      laneNoHardStop: 'NO HARD STOP',
      laneTelemetryOnly: 'TELEMETRY ONLY',
      laneDwDesc: 'Latency: 2h–24h pipeline • Passive alerts only (50/80/100%) • Blind in Sandboxes',
      laneStdmDesc: 'Latency: ~5 min refresh • AI quality/RAG/latency traces • ZERO hard spend cap',
      laneL1Desc: 'MeterWard_Budget_Check_Subflow / FinOpsGuardrailService.checkBudget() • 3MB Provider Free Platform Cache (local.FinOpsGuard)',
      laneL2Desc: 'FinOpsAnomalyWatchdogScheduler (15m Zero-Touch) -> FinOps_Circuit_Trip__e -> AgentKillSwitchQueueable -> BotVersionActivation (InActive)',
      laneL3Desc: 'DigitalWalletTelemetryService • sfsqlquery on TenantEnrichedUsageEvent__dll + computeConsumption',
      pipeTitle: '100% On-Platform 2GP Execution Pipeline (Zero External Callouts)',
      pipeNode2: 'Async aggregation preventing UNABLE_TO_LOCK_ROW',
      pipeNode3: 'Decoupled trigger preventing MIXED_DML_OPERATION',
      pipeNode5Title: 'FinOpsAlertDispatcher + Audit Log + Layer 3',
      honestyTitle: 'Technical Honesty Note (Zero-Hype vs MuleSoft USD 2,000+/mo):',
      honestyBody: '<50ms inline cutoff applies to Flows/Apex wrapped via MeterWard_Budget_Check_Subflow or our SDK Guardrail. Even if a developer forgets Layer 1 on an agent, FinOpsAnomalyWatchdogScheduler catches unwrapped anomalies every 15 minutes, auto-tripping Layer 2 in Armed mode (or alerting via native Bell + Admin Email in Observe-Only mode) — 0 HTTP callouts, BYO-DAST exempt.',
      traceTitle: 'Millisecond Execution Trace Console',

      cicdHeading: 'Pre-Deploy CI/CD Credit-Diff & Sandbox Estimator',
      cicdSubheading: '#1 Anti-Sherlocking Moat: Digital Wallet does not exist in Sandboxes (even though Sandboxes bill 16 Flex Credits/action). Block 10x traps and Queueable loops right inside Pull Requests.',
      pr418Chip: 'PR #418 (10x Flow Trap)',
      pr422Chip: 'PR #422 (Queueable Loop)',
      pr431Chip: 'PR #431 (Data 360 Idle)',
      pr439Chip: 'PR #439 (Guarded PASS)',
      prCustomChip: 'Custom PR What-If',
      prParamsTitle: 'Pull Request Parameters (Live What-If)',
      prInvocations: 'Estimated Monthly Invocations (Prod)',
      prSandboxRuns: 'Monthly Sandbox QA Runs (16 cr)',
      prActionType: 'Base Action Type in PR',
      prOptPrompt: 'Prompt / Simple Flow (2 cr = USD 0.01)',
      prOptStd: 'Agentforce Standard Action (20 cr = USD 0.10)',
      prOptVoice: 'Agentforce Voice Turn (30 cr = USD 0.15)',
      prTrapToggle: '10x Flow/Trigger Trap Detected',
      prTrapSub: 'Escalates USD 0.01 -> USD 0.10 automation without ISCHANGED() guard',
      prLoopToggle: 'Queueable / Flow Recursion Risk',
      prLoopSub: 'Unbounded re-enqueue or Flow loop calling Prompt Builder',
      prWrappedToggle: 'Wrapped with FinOpsGuardrailService',
      prWrappedSub: 'Includes checkBudget() (<50ms) + deterministic pre-filter',
      prKpiProd: 'Monthly Prod Spend (20/30 cr)',
      prKpiSandbox: 'Monthly Sandbox Spend (16 cr)',
      prKpiAnnual: 'Combined Annual Impact',
      prRateNote: '2026 Rate Card (USD 0.005/cr)',
      prKpiSavings: 'MeterWard Remediation Savings',
      prSavingsSub: 'Pre-filter + Guardrail Wrapper',
      prFindingsTitle: 'Static Analyzer Findings (cicd-credit-diff.mjs)',
      prDiffTitle: 'Exact Recommended Remediation (Diff)',
      prBotTitle: 'Automated GitHub / Gearset / Copado PR Comment Preview',
      btnCopyMd: 'Copy PR Markdown',

      cfoHeading: 'CFO Chargeback, Contract Optimizer & Invoice Dispute Pack',
      cfoSubheading: 'Real cost-center allocation for NetSuite/SAP/FOCUS, independent Flex vs Profile Pricing vs AELA vs MuleSoft optimizer, Mar–Jul 2026 billing anomaly detector, and 1-click CSV + Forensic PDF exports.',
      btnExportCsv: 'Download Accounting CSV',
      btnExportDisputeCsv: 'Dispute Evidence CSV',
      btnPrintReport: 'Forensic PDF / Print Report',
      cfoKpiCr: 'Total Monthly Consumption',
      cfoKpiMo: 'Monthly Spend (Rate Card)',
      cfoKpiYr: 'Projected Annual Run-Rate',
      cfoKpiOver: 'Departments Over Budget',
      cfoMatrixTitle: 'Editable Department Chargeback Matrix (ERP / NetSuite / SAP / FOCUS)',
      cfoMatrixSub: 'Edit Standard (20 cr), Voice (30 cr), Sandbox (16 cr) volumes or Budgets to recalculate all contracts and exports live.',
      btnResetDefaults: 'Reset Defaults',
      thDept: 'Department / BU',
      thGl: 'GL Code',
      thStd: 'Std Actions (20 cr)',
      thVoice: 'Voice Actions (30 cr)',
      thSbx: 'Sandbox QA (16 cr)',
      thBudget: 'Monthly Budget (USD)',
      thTotCr: 'Flex Credits',
      thTotUsd: 'Monthly Cost (USD)',
      thVar: 'Variance',
      optTitle: 'Live Salesforce Contract Optimizer (4 Commercial Models)',
      optSub: 'Compare your annualized demand across Flex Credits PayGo, Profile/Seat Pricing, AELA, and MuleSoft Agent Fabric (USD 2,000+/mo).',
      optSeats: 'Active Agentforce Users / Seats',
      optDiscount: 'Order Form Volume Discount (%)',
      optSeatTier: 'Profile / Seat Pricing Tier',
      optSeat125: 'Employee Add-on (USD 125 / user / mo)',
      optSeat250: 'Hybrid Profile Tier (USD 250 / user / mo)',
      optSeat550: 'Agentforce 1 Edition (USD 550 / user / mo)',
      optAelaFloor: 'AELA Minimum Commitment',
      optAela250: 'Mid-Market AELA (USD 250,000 / yr)',
      optAela500: 'Enterprise AELA (USD 500,000 / yr)',
      anomTitle: 'Forensic Billing Anomaly Detector (Mar–Jul 2026 Regression Pattern)',
      anomSub: 'Independent cross-check of verified TenantEnrichedUsageEvent__dll telemetry against Salesforce invoice line items. Select items to compile your Dispute Pack.',
      disputeRecoverable: 'Selected Recoverable Claim:',
      thSel: 'Sel',
      thPeriod: 'Period',
      thCategory: 'Forensic Finding / Category',
      thVerified: 'Verified (cr)',
      thBilled: 'Billed (cr)',
      thDeltaUsd: 'Overcharge (USD)',
      thSeverity: 'Severity',
      anomChartTitle: 'Verified Telemetry vs Salesforce Invoice (Mar–Jul 2026)',

      footerTrust: 'Zero-Egress Architecture: Zero Remote Site Settings • Zero Outbound Named Credentials • Zero External Storage • Full SOC 2 / ISO 27001 / Salesforce Shield Inheritance.',
      footerDisclaimer: 'Interactive simulator calibrated to public 2026 Salesforce Rate Card (USD 500 per 100,000 Flex Credits). Runs 100% client-side (CSP connect-src: none).',
      footerLegal: 'MeterWard — a division of Clock & Comet Studio LLC. Independent software built for Salesforce; not affiliated with, sponsored by, or endorsed by Salesforce, Inc.',
      footerCtaTitle: 'Want to audit your own org in 60 seconds at USD 0 cost?',
      footerCtaSub: 'Run our MIT Open-Source scanner locally (read-only, zero external access).',
      footerCtaBtn: 'Open 60s Leak Scanner',
      scanBadge: 'MIT OPEN-SOURCE • ZERO-EGRESS • USD 0',
      scanModalTitle: '60-Second Open-Source Credit Leak Scanner',
      scanModalIntro: 'Audit any Salesforce org or local SFDX repo without sharing credentials. Flags unwrapped agents, 10x Flow/Trigger traps, disabled Digital Wallet alerts, and idle Data Streams.',
      scanTabCli: 'Node.js CLI (sf-credit-leak-scanner.mjs)',
      scanTabApex: 'Apex Read-Only (Developer Console)',
      btnCopyCmd: 'Copy Commands',
      btnRunLiveDemo: 'Run --demo Here (2s)',
      btnCopyApex: 'Copy Apex Snippet',
      trustChip1: '0 Remote Site Settings',
      trustChip2: '0 Named Credentials',
      trustChip3: '0 External APIs',
      trustChip4: 'Salesforce Code Analyzer v5 Ready',
      disputeBadge: 'FORENSIC AUDIT PACK • ORDER FORM RECONCILIATION',
      disputeModalTitle: 'Forensic Invoice Dispute Report (Printable / PDF View)',
      memoBadge: 'EXECUTIVE CFO MEMO • INFOSEC & FINANCE APPROVAL',
      memoModalTitle: 'CFO & Board Approval Memo (Printable / PDF View)',
      btnPrintPdf: 'Print / Save PDF'
    }
  };

  /* ==========================================================================
     FORMATTERS & HELPERS
     ========================================================================== */
  function fmtInt(n) {
    return Math.round(Number(n) || 0).toLocaleString('en-US');
  }

  function fmtUsd(n, decimals) {
    const val = Number(n) || 0;
    const d = typeof decimals === 'number' ? decimals : (Math.abs(val) < 100 ? 2 : 0);
    return 'USD ' + val.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function csvCell(val) {
    const raw = String(val == null ? '' : val);
    const s = /^[=+\-@\t\r]/.test(raw) ? "'" + raw : raw;
    if (/[",\r\n]/.test(s)) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function downloadBlob(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(okMsg);
      }).catch(function () {
        fallbackCopy(text, okMsg);
      });
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(okMsg);
    } catch (_err) {
      showToast(okMsg);
    }
    document.body.removeChild(ta);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast-banner');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.add('hidden');
    }, 2800);
  }

  /* SLDS 2 Live Native Salesforce Alert Toast (Bell + Admin Email, Zero-Egress) */
  let sfAlertToastTimer = null;
  let sfAlertToastPaused = false;
  let sfAlertToastState = null;

  function renderSfAlertToast() {
    const el = document.getElementById('sf-alert-toast');
    if (!el || !sfAlertToastState) return;
    const isEn = state.lang === 'en';
    const d = sfAlertToastState;

    el.classList.remove('mode-armed', 'mode-observe', 'mode-safe');
    el.classList.add('mode-' + (d.variant || 'safe'));

    const titleEl = document.getElementById('sf-toast-title');
    const badgeEl = document.getElementById('sf-toast-badge');
    const msgEl = document.getElementById('sf-toast-message');
    const metaEl = document.getElementById('sf-toast-meta');
    const closeBtn = document.getElementById('sf-toast-close');

    if (titleEl) titleEl.textContent = t('sfToastTitle');
    if (msgEl) msgEl.textContent = t('sfToastMsg');
    if (closeBtn) closeBtn.setAttribute('aria-label', t('sfToastDismissAria'));

    if (badgeEl) {
      badgeEl.textContent = isEn ? d.badgeEn : d.badgeEs;
      badgeEl.className = 'badge mono ' + (d.variant === 'armed' ? 'badge-danger' : (d.variant === 'observe' ? 'badge-amber' : 'badge-success'));
    }
    if (metaEl) {
      metaEl.textContent = isEn ? d.metaEn : d.metaEs;
    }
  }

  function scheduleSfAlertAutoHide() {
    clearTimeout(sfAlertToastTimer);
    if (sfAlertToastPaused) return;
    sfAlertToastTimer = setTimeout(function () {
      hideSfAlertToast();
    }, 14000);
  }

  function showSfAlertToast(opts) {
    const el = document.getElementById('sf-alert-toast');
    if (!el) return;
    sfAlertToastState = opts;
    renderSfAlertToast();
    el.classList.remove('hidden');
    scheduleSfAlertAutoHide();
  }

  function hideSfAlertToast() {
    const el = document.getElementById('sf-alert-toast');
    if (el) el.classList.add('hidden');
    clearTimeout(sfAlertToastTimer);
    sfAlertToastState = null;
  }

  /* ==========================================================================
     GLOBAL APP STATE & ACCESSIBLE MODAL CONTROLLER
     ========================================================================== */
  const state = {
    lang: 'en',
    theme: 'light',
    activeTab: 'sim',
    activeReportMode: null, // 'dispute' | 'memo' | null
    lastFocusEl: null
  };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function getFocusableElements(root) {
    return Array.prototype.slice.call(
      root.querySelectorAll('button:not([disabled]):not(.hidden), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return el.offsetParent !== null;
    });
  }

  function openModal(id) {
    const overlay = document.getElementById(id);
    if (!overlay) return;
    state.lastFocusEl = document.activeElement;
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    const focusables = getFocusableElements(overlay);
    if (focusables.length > 0) {
      focusables[0].focus();
    }
  }

  function closeAllModals() {
    ['modal-scanner', 'modal-dispute'].forEach(function (id) {
      const overlay = document.getElementById(id);
      if (overlay) overlay.classList.add('hidden');
    });
    state.activeReportMode = null;
    document.body.classList.remove('modal-open');
    if (state.lastFocusEl && typeof state.lastFocusEl.focus === 'function') {
      try { state.lastFocusEl.focus(); } catch (_err) { /* ignore detached */ }
      state.lastFocusEl = null;
    }
  }

  /* ==========================================================================
     MODULE 1: BILL-SHOCK & RUNAWAY LOOP SIMULATOR
     ========================================================================== */
  const SIM_PRESETS = {
    cxi: {
      agents: 6,
      actionsHr: 350,
      voicePct: 20,
      sandboxPct: 15,
      poolCredits: 500000,
      hardCapUsd: 1200,
      trap10x: true,
      loopMultiplier: 9.15, // Calibrated: ~6.2M Flex Credits (USD 31,000) across 72h runaway window!
      autoLoopHour: 14
    },
    prompt: {
      agents: 3,
      actionsHr: 250,
      voicePct: 5,
      sandboxPct: 10,
      poolCredits: 250000,
      hardCapUsd: 600,
      trap10x: true,
      loopMultiplier: 7.4, // ~2.7M Flex Credits overnight Prompt Builder recursion
      autoLoopHour: 10
    },
    midmarket: {
      agents: 6,
      actionsHr: 450,
      voicePct: 20,
      sandboxPct: 20,
      poolCredits: 1000000,
      hardCapUsd: 2400,
      trap10x: false,
      loopMultiplier: 4.5, // ~2.9M Flex Credits mid-market 6-agent burst
      autoLoopHour: 20
    }
  };

  const sim = {
    preset: 'cxi',
    running: false,
    speed: 1,
    timerId: null,
    maxHours: 72,
    hour: 0,
    loopTriggeredAt: null,
    trippedAt: null,
    series: [], // [{h, unCr, unUsd, gdCr, gdUsd, sbxUsd}]
    unCredits: 0,
    gdCredits: 0,
    sbxCredits: 0
  };

  function getSimParams() {
    return {
      agents: Number(document.getElementById('sim-agents').value),
      actionsHr: Number(document.getElementById('sim-actions').value),
      voicePct: Number(document.getElementById('sim-voice').value),
      sandboxPct: Number(document.getElementById('sim-sandbox').value),
      poolCredits: Number(document.getElementById('sim-pool').value),
      hardCapUsd: Number(document.getElementById('sim-cap').value),
      trap10x: document.getElementById('sim-trap10x').checked,
      loopMultiplier: (SIM_PRESETS[sim.preset] && SIM_PRESETS[sim.preset].loopMultiplier) || 11.0,
      autoLoopHour: (SIM_PRESETS[sim.preset] && SIM_PRESETS[sim.preset].autoLoopHour) || 14
    };
  }

  function syncSimReadouts() {
    const p = getSimParams();
    document.getElementById('sim-agents-val').textContent = String(p.agents);
    document.getElementById('sim-actions-val').textContent = fmtInt(p.actionsHr) + ' /h';
    document.getElementById('sim-voice-val').textContent = p.voicePct + '%';
    document.getElementById('sim-sandbox-val').textContent = p.sandboxPct + '%';
    const poolCompact = p.poolCredits >= 1000000
      ? (p.poolCredits / 1000000).toFixed(p.poolCredits % 1000000 === 0 ? 0 : 2) + 'M cr'
      : Math.round(p.poolCredits / 1000) + 'k cr';
    document.getElementById('sim-pool-val').textContent = poolCompact + ' (' + fmtUsd(p.poolCredits * RATE.USD_PER_CREDIT, 0) + ')';
    document.getElementById('sim-cap-val').textContent = fmtUsd(p.hardCapUsd, 0);
  }

  function applySimPreset(presetKey, seedHours) {
    const cfg = SIM_PRESETS[presetKey];
    if (!cfg) return;
    sim.preset = presetKey;
    document.querySelectorAll('[data-preset]').forEach(function (btn) {
      const active = btn.dataset.preset === presetKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    document.getElementById('sim-agents').value = cfg.agents;
    document.getElementById('sim-actions').value = cfg.actionsHr;
    document.getElementById('sim-voice').value = cfg.voicePct;
    document.getElementById('sim-sandbox').value = cfg.sandboxPct;
    document.getElementById('sim-pool').value = cfg.poolCredits;
    document.getElementById('sim-cap').value = cfg.hardCapUsd;
    document.getElementById('sim-trap10x').checked = cfg.trap10x;
    syncSimReadouts();
    resetSim();
    const previewSteps = typeof seedHours === 'number' ? seedHours : 26;
    for (let i = 0; i < previewSteps; i++) {
      stepSimHour(true);
    }
    renderSimUI();
  }

  function stopSimLoop() {
    sim.running = false;
    if (sim.timerId) {
      clearInterval(sim.timerId);
      sim.timerId = null;
    }
    const playBtn = document.getElementById('sim-btn-play');
    if (playBtn) {
      playBtn.innerHTML = '<svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg><span>' + escapeHtml(t('btnPlay')) + '</span>';
    }
  }

  function startSimLoop() {
    if (sim.hour >= sim.maxHours) {
      resetSim();
    }
    sim.running = true;
    const playBtn = document.getElementById('sim-btn-play');
    if (playBtn) {
      playBtn.innerHTML = '<svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg><span>' + escapeHtml(t('btnPause')) + '</span>';
    }
    if (sim.timerId) clearInterval(sim.timerId);
    const intervalMs = sim.speed === 2 ? 110 : 220;
    sim.timerId = setInterval(stepSimHour, intervalMs);
  }

  function resetSim() {
    stopSimLoop();
    sim.hour = 0;
    sim.loopTriggeredAt = null;
    sim.trippedAt = null;
    sim.unCredits = 0;
    sim.gdCredits = 0;
    sim.sbxCredits = 0;
    sim.series = [{ h: 0, unCr: 0, unUsd: 0, gdCr: 0, gdUsd: 0, sbxUsd: 0 }];
    renderSimUI();
  }

  function triggerRunawayLoop() {
    if (sim.loopTriggeredAt === null) {
      sim.loopTriggeredAt = Math.max(1, sim.hour);
    }
    if (!sim.running) {
      startSimLoop();
    }
    renderSimUI();
  }

  function recomputeSimUpToCurrentHour() {
    const targetH = sim.hour;
    const savedLoopAt = sim.loopTriggeredAt;
    sim.hour = 0;
    sim.trippedAt = null;
    sim.unCredits = 0;
    sim.gdCredits = 0;
    sim.sbxCredits = 0;
    sim.series = [{ h: 0, unCr: 0, unUsd: 0, gdCr: 0, gdUsd: 0, sbxUsd: 0 }];
    sim.loopTriggeredAt = savedLoopAt;
    for (let i = 0; i < targetH; i++) {
      stepSimHour(true);
    }
    renderSimUI();
  }

  function stepSimHour(silent) {
    if (sim.hour >= sim.maxHours) {
      stopSimLoop();
      return;
    }
    sim.hour += 1;
    const p = getSimParams();

    // Auto-trigger preset incident at its signature hour so Play always showcases a dramatic realistic event!
    if (sim.loopTriggeredAt === null && sim.hour === p.autoLoopHour) {
      sim.loopTriggeredAt = sim.hour;
    }

    // Blended credits per prod action (20 cr std vs 30 cr voice)
    const voiceShare = p.voicePct / 100;
    const avgProdCr = (1 - voiceShare) * RATE.CREDITS_STANDARD + voiceShare * RATE.CREDITS_VOICE;

    // Slight diurnal wave (0.85..1.18)
    const wave = 1 + 0.16 * Math.sin((sim.hour / 24) * Math.PI * 2);
    const baseProdActions = p.actionsHr * (0.65 + p.agents * 0.06) * wave;

    // Sandbox QA actions (16 credits/action — blind to Digital Wallet!)
    const sbxActions = baseProdActions * (p.sandboxPct / 100);
    const hourlySbxCredits = sbxActions * RATE.CREDITS_SANDBOX;

    // Runaway loop & 10x Flow/Trigger Trap amplification
    let loopFactor = 1;
    if (sim.loopTriggeredAt !== null && sim.hour >= sim.loopTriggeredAt) {
      const hoursInLoop = sim.hour - sim.loopTriggeredAt;
      const ramp = Math.min(1, (hoursInLoop + 1) / 3);
      const trapBoost = p.trap10x ? 1.55 : 1.0;
      loopFactor = 1 + (p.loopMultiplier - 1) * ramp * trapBoost;
    }

    const hourlyProdCredits = baseProdActions * avgProdCr * loopFactor;
    const totalHourlyUnCredits = hourlyProdCredits + hourlySbxCredits;

    // Unguarded org burns everything relentlessly (Digital Wallet has NO hard stop)
    sim.unCredits += totalHourlyUnCredits;
    sim.sbxCredits += hourlySbxCredits;

    // MeterWard Guarded Org: enforces hardCapUsd (converted to credits) cleanly via Layer 1 + Layer 2
    const hardCapCredits = p.hardCapUsd / RATE.USD_PER_CREDIT;
    let justTripped = false;
    if (sim.trippedAt === null) {
      if (sim.gdCredits + totalHourlyUnCredits >= hardCapCredits) {
        // Circuit breaker trips with tiny bounded overshoot (<0.8% for unwrapped native bots)
        const tinyBuffer = Math.min(totalHourlyUnCredits, 1800);
        sim.gdCredits = Math.min(sim.unCredits, hardCapCredits + tinyBuffer);
        sim.trippedAt = sim.hour;
        justTripped = true;
      } else {
        sim.gdCredits += totalHourlyUnCredits;
      }
    }

    sim.series.push({
      h: sim.hour,
      unCr: sim.unCredits,
      unUsd: sim.unCredits * RATE.USD_PER_CREDIT,
      gdCr: sim.gdCredits,
      gdUsd: sim.gdCredits * RATE.USD_PER_CREDIT,
      sbxUsd: sim.sbxCredits * RATE.USD_PER_CREDIT
    });

    if (!silent) {
      if (justTripped) {
        showSfAlertToast({
          variant: 'safe',
          badgeEn: 'CIRCUIT TRIPPED',
          badgeEs: 'CIRCUITO DISPARADO',
          metaEn: 'FinOpsAlertDispatcher • Hard Cap ' + fmtUsd(p.hardCapUsd, 0) + ' tripped @ T+' + String(sim.trippedAt).padStart(2, '0') + 'h • BotVersionActivation = InActive',
          metaEs: 'FinOpsAlertDispatcher • Tope Duro ' + fmtUsd(p.hardCapUsd, 0) + ' activado @ T+' + String(sim.trippedAt).padStart(2, '0') + 'h • BotVersionActivation = InActive'
        });
      }
      renderSimUI();
    }
  }

  function renderSimUI() {
    const p = getSimParams();
    const unUsd = sim.unCredits * RATE.USD_PER_CREDIT;
    const gdUsd = sim.gdCredits * RATE.USD_PER_CREDIT;
    const sbxUsd = sim.sbxCredits * RATE.USD_PER_CREDIT;
    const poolUsd = p.poolCredits * RATE.USD_PER_CREDIT;
    const overageUsd = Math.max(0, unUsd - poolUsd);
    const savedUsd = Math.max(0, unUsd - gdUsd);
    const savedPct = unUsd > 0 ? Math.round((savedUsd / unUsd) * 100) : 0;

    // Clock & Progress
    const hh = String(sim.hour).padStart(2, '0');
    document.getElementById('sim-clock').textContent = 'T+' + hh + 'h / ' + sim.maxHours + 'h';
    document.getElementById('sim-progress-fill').style.width = ((sim.hour / sim.maxHours) * 100).toFixed(1) + '%';

    const loopInd = document.getElementById('sim-loop-indicator');
    if (sim.loopTriggeredAt !== null) {
      loopInd.textContent = t('loopActive') + ' (T+' + sim.loopTriggeredAt + 'h)';
      loopInd.className = 'status-pill danger';
    } else {
      loopInd.textContent = t('loopIdle');
      loopInd.className = 'status-pill neutral';
    }

    // Play/Pause button label refresh on language toggle
    const playBtn = document.getElementById('sim-btn-play');
    if (playBtn) {
      playBtn.innerHTML = sim.running
        ? '<svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg><span>' + escapeHtml(t('btnPause')) + '</span>'
        : '<svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg><span>' + escapeHtml(t('btnPlay')) + '</span>';
    }

    // Unguarded Metrics
    document.getElementById('sim-un-credits').textContent = fmtInt(sim.unCredits) + ' cr';
    document.getElementById('sim-un-usd').textContent = fmtUsd(unUsd, 0);
    document.getElementById('sim-un-overage').textContent = fmtUsd(overageUsd, 0);
    document.getElementById('sim-un-sandbox').textContent = fmtUsd(sbxUsd, 0);

    const unStatus = document.getElementById('sim-un-status');
    const unLog = document.getElementById('sim-un-log');
    if (unUsd > poolUsd) {
      unStatus.textContent = state.lang === 'en' ? 'OVERAGE IN ARREARS' : 'OVERAGE EN MORA';
      unStatus.className = 'status-pill danger';
      unLog.textContent = state.lang === 'en'
        ? '[T+' + hh + 'h] Digital Wallet 100% threshold exceeded. NO HARD STOP — Salesforce continues executing & billing arrears overages (' + fmtUsd(overageUsd, 0) + ' unbudgeted).'
        : '[T+' + hh + 'h] Digital Wallet superó 100%. SIN TOPE DURO — Salesforce sigue ejecutando y facturando overages en mora (' + fmtUsd(overageUsd, 0) + ' fuera de presupuesto).';
    } else if (unUsd > poolUsd * 0.8) {
      unStatus.textContent = state.lang === 'en' ? '80% PASSIVE ALERT' : 'ALERTA PASIVA 80%';
      unStatus.className = 'status-pill amber';
      unLog.textContent = state.lang === 'en'
        ? '[T+' + hh + 'h] Passive email queued (pipeline delay 2h–6h). Sandbox QA burn (' + fmtUsd(sbxUsd, 0) + ') omitted from Digital Wallet cards.'
        : '[T+' + hh + 'h] Correo pasivo en cola (retraso pipeline 2h–6h). Gasto Sandbox QA (' + fmtUsd(sbxUsd, 0) + ') omitido en tarjetas Digital Wallet.';
    } else {
      unStatus.textContent = state.lang === 'en' ? 'PASSIVE MONITORING' : 'MONITOREO PASIVO';
      unStatus.className = 'status-pill neutral';
      unLog.textContent = state.lang === 'en'
        ? '[T+' + hh + 'h] Digital Wallet active (view-only). No native hard spend cap enabled.'
        : '[T+' + hh + 'h] Digital Wallet listo (solo lectura). Sin tope duro nativo (overages se facturan en mora).';
    }

    // Guarded Metrics
    document.getElementById('sim-gd-credits').textContent = fmtInt(sim.gdCredits) + ' cr';
    document.getElementById('sim-gd-usd').textContent = fmtUsd(gdUsd, 0);
    document.getElementById('sim-gd-saved').textContent = fmtUsd(savedUsd, 0);
    document.getElementById('sim-gd-saved-pct').textContent = savedPct + (state.lang === 'en' ? '% prevented' : '% evitado');

    const gdStatus = document.getElementById('sim-gd-status');
    const gdLog = document.getElementById('sim-gd-log');
    if (sim.trippedAt !== null) {
      gdStatus.textContent = state.lang === 'en' ? 'CIRCUIT TRIPPED (SAFE)' : 'CIRCUITO DISPARADO';
      gdStatus.className = 'status-pill success';
      gdLog.textContent = state.lang === 'en'
        ? '[T+' + String(sim.trippedAt).padStart(2, '0') + 'h] Layer 1 checkBudget() tripped in 34ms -> FinOps_Circuit_Trip__e -> BotVersionActivationStatus.InActive (1.8s). Zero extra burn.'
        : '[T+' + String(sim.trippedAt).padStart(2, '0') + 'h] Capa 1 checkBudget() disparada en 34ms -> FinOps_Circuit_Trip__e -> BotVersionActivationStatus.InActive (1.8s). Fuga frenada.';
    } else if (gdUsd >= p.hardCapUsd * 0.8) {
      gdStatus.textContent = state.lang === 'en' ? 'NEAR HARD CAP' : 'CERCA DEL TOPE';
      gdStatus.className = 'status-pill amber';
      gdLog.textContent = state.lang === 'en'
        ? '[T+' + hh + 'h] Approaching MeterWard hard cap (' + fmtUsd(p.hardCapUsd, 0) + '). Platform Cache local.FinOpsGuard armed (<50ms).'
        : '[T+' + hh + 'h] Aproximándose al Tope Duro MeterWard (' + fmtUsd(p.hardCapUsd, 0) + '). Platform Cache local.FinOpsGuard armado (<50ms).';
    } else {
      gdStatus.textContent = state.lang === 'en' ? 'PROTECTED' : 'PROTEGIDO';
      gdStatus.className = 'status-pill success';
      gdLog.textContent = state.lang === 'en'
        ? '[T+' + hh + 'h] FinOpsGuardrailService armed in 3MB Provider Free Platform Cache (local.FinOpsGuard). 0 extra Flex Credits.'
        : '[T+' + hh + 'h] FinOpsGuardrailService activo en Platform Cache 3MB (local.FinOpsGuard). 0 Flex Credits extra.';
    }

    renderSimChart(p);
  }

  function renderSimChart(p) {
    const container = document.getElementById('sim-svg-container');
    if (!container) return;

    const isLight = state.theme === 'light';
    const isEn = state.lang === 'en';
    const cDanger = isLight ? '#BA0517' : '#FB7185';
    const cSafe = isLight ? '#1E6B3A' : '#34D399';
    const cPool = isLight ? '#9A4D00' : '#FBBF24';
    const cCap = isLight ? '#0166B8' : '#38A5FF';

    const W = 760;
    const H = 265;
    const pad = { top: 20, right: 24, bottom: 34, left: 74 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const poolUsd = p.poolCredits * RATE.USD_PER_CREDIT;
    const maxDataUsd = sim.series.reduce(function (m, pt) {
      return Math.max(m, pt.unUsd, pt.gdUsd);
    }, 0);
    const maxY = Math.max(p.hardCapUsd * 1.4, poolUsd * 1.25, maxDataUsd * 1.12, 2000);

    function sx(h) { return pad.left + (h / sim.maxHours) * plotW; }
    function sy(usd) { return pad.top + plotH - (usd / maxY) * plotH; }

    // Y gridlines (4 ticks)
    let gridSvg = '';
    for (let i = 0; i <= 4; i++) {
      const val = (maxY / 4) * i;
      const y = sy(val);
      gridSvg += '<line x1="' + pad.left + '" y1="' + y.toFixed(1) + '" x2="' + (W - pad.right) + '" y2="' + y.toFixed(1) + '" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 3"/>';
      gridSvg += '<text x="' + (pad.left - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="10.5" font-family="ui-monospace,monospace" fill="currentColor" fill-opacity="0.72">' + fmtUsd(val, 0) + '</text>';
    }

    // X ticks (0h, 12h, 24h, 36h, 48h, 60h, 72h)
    for (let h = 0; h <= 72; h += 12) {
      const x = sx(h);
      gridSvg += '<text x="' + x.toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="10.5" font-family="ui-monospace,monospace" fill="currentColor" fill-opacity="0.72">T+' + h + 'h</text>';
    }

    // Reference lines: Prepaid Pool & Hard Cap
    const yPool = sy(Math.min(poolUsd, maxY));
    const yCap = sy(Math.min(p.hardCapUsd, maxY));
    let refSvg = '';
    if (poolUsd <= maxY) {
      refSvg += '<line x1="' + pad.left + '" y1="' + yPool.toFixed(1) + '" x2="' + (W - pad.right) + '" y2="' + yPool.toFixed(1) + '" stroke="' + cPool + '" stroke-width="1.4" stroke-dasharray="6 4"/>';
      refSvg += '<text x="' + (W - pad.right - 4) + '" y="' + (yPool - 5).toFixed(1) + '" text-anchor="end" font-size="10" font-weight="700" fill="' + cPool + '">Pool ' + fmtUsd(poolUsd, 0) + '</text>';
    }
    if (p.hardCapUsd <= maxY) {
      refSvg += '<line x1="' + pad.left + '" y1="' + yCap.toFixed(1) + '" x2="' + (W - pad.right) + '" y2="' + yCap.toFixed(1) + '" stroke="' + cCap + '" stroke-width="1.4" stroke-dasharray="4 4"/>';
      refSvg += '<text x="' + (pad.left + 6) + '" y="' + (yCap - 5).toFixed(1) + '" text-anchor="start" font-size="10" font-weight="700" fill="' + cCap + '">' + (isEn ? 'MeterWard Cap ' : 'Tope MeterWard ') + fmtUsd(p.hardCapUsd, 0) + '</text>';
    }

    // Build paths
    const unPoints = sim.series.map(function (pt) { return sx(pt.h).toFixed(1) + ',' + sy(pt.unUsd).toFixed(1); });
    const gdPoints = sim.series.map(function (pt) { return sx(pt.h).toFixed(1) + ',' + sy(pt.gdUsd).toFixed(1); });

    const lastPt = sim.series[sim.series.length - 1];
    const unLine = 'M' + unPoints.join(' L');
    const unArea = unLine + ' L' + sx(lastPt.h).toFixed(1) + ',' + sy(0).toFixed(1) + ' L' + sx(0).toFixed(1) + ',' + sy(0).toFixed(1) + ' Z';
    const gdLine = 'M' + gdPoints.join(' L');
    const gdArea = gdLine + ' L' + sx(lastPt.h).toFixed(1) + ',' + sy(0).toFixed(1) + ' L' + sx(0).toFixed(1) + ',' + sy(0).toFixed(1) + ' Z';

    // Trip marker
    let markersSvg = '';
    if (sim.loopTriggeredAt !== null) {
      const lx = sx(sim.loopTriggeredAt);
      markersSvg += '<line x1="' + lx.toFixed(1) + '" y1="' + pad.top + '" x2="' + lx.toFixed(1) + '" y2="' + (H - pad.bottom) + '" stroke="' + cDanger + '" stroke-opacity="0.50" stroke-dasharray="3 3"/>';
      markersSvg += '<text x="' + (lx + 4).toFixed(1) + '" y="' + (pad.top + 11) + '" font-size="9.5" font-weight="700" fill="' + cDanger + '">' + (isEn ? 'LOOP @ T+' : 'BUCLE @ T+') + sim.loopTriggeredAt + 'h</text>';
    }
    if (sim.trippedAt !== null) {
      const tripPt = sim.series[sim.trippedAt] || lastPt;
      const tx = sx(tripPt.h);
      const ty = sy(tripPt.gdUsd);
      markersSvg += '<circle cx="' + tx.toFixed(1) + '" cy="' + ty.toFixed(1) + '" r="6" fill="' + cSafe + '" fill-opacity="0.28"/>';
      markersSvg += '<circle cx="' + tx.toFixed(1) + '" cy="' + ty.toFixed(1) + '" r="3.5" fill="' + cSafe + '" stroke="#FFFFFF" stroke-width="1.4"/>';
      markersSvg += '<text x="' + (tx + 8).toFixed(1) + '" y="' + Math.max(pad.top + 14, ty - 7).toFixed(1) + '" font-size="10" font-weight="700" fill="' + cSafe + '">' + (isEn ? 'MeterWard TRIP @ T+' : 'CORTE MeterWard @ T+') + sim.trippedAt + 'h</text>';
    }

    // Current leading dots
    const dotUn = '<circle cx="' + sx(lastPt.h).toFixed(1) + '" cy="' + sy(lastPt.unUsd).toFixed(1) + '" r="4" fill="' + cDanger + '"/>';
    const dotGd = '<circle cx="' + sx(lastPt.h).toFixed(1) + '" cy="' + sy(lastPt.gdUsd).toFixed(1) + '" r="4" fill="' + cSafe + '"/>';

    const svg = [
      '<svg id="sim-burn-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + escapeHtml(isEn ? 'Cumulative burn rate chart' : 'Gráfica de burn rate acumulado') + '">',
      '<defs>',
      '  <linearGradient id="unGrad" x1="0" y1="0" x2="0" y2="1">',
      '    <stop offset="0%" stop-color="' + cDanger + '" stop-opacity="0.30"/>',
      '    <stop offset="100%" stop-color="' + cDanger + '" stop-opacity="0.02"/>',
      '  </linearGradient>',
      '  <linearGradient id="gdGrad" x1="0" y1="0" x2="0" y2="1">',
      '    <stop offset="0%" stop-color="' + cSafe + '" stop-opacity="0.26"/>',
      '    <stop offset="100%" stop-color="' + cSafe + '" stop-opacity="0.02"/>',
      '  </linearGradient>',
      '</defs>',
      gridSvg,
      refSvg,
      '<path d="' + unArea + '" fill="url(#unGrad)"/>',
      '<path d="' + gdArea + '" fill="url(#gdGrad)"/>',
      '<path d="' + unLine + '" fill="none" stroke="' + cDanger + '" stroke-width="2.6" stroke-linejoin="round"/>',
      '<path d="' + gdLine + '" fill="none" stroke="' + cSafe + '" stroke-width="2.6" stroke-linejoin="round"/>',
      markersSvg,
      dotUn,
      dotGd,
      '<line id="sim-hover-line" x1="0" y1="' + pad.top + '" x2="0" y2="' + (H - pad.bottom) + '" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="2 2" visibility="hidden"/>',
      '<rect id="sim-hover-zone" x="' + pad.left + '" y="' + pad.top + '" width="' + plotW + '" height="' + plotH + '" fill="transparent" style="cursor:crosshair;"/>',
      '</svg>'
    ].join('');

    container.innerHTML = svg;

    // Bind interactive hover crosshair
    const zone = document.getElementById('sim-hover-zone');
    const hoverLine = document.getElementById('sim-hover-line');
    const tooltip = document.getElementById('sim-chart-tooltip');
    if (zone && hoverLine && tooltip) {
      zone.addEventListener('mousemove', function (evt) {
        const rect = zone.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (evt.clientX - rect.left) / rect.width));
        const targetH = Math.round(ratio * sim.maxHours);
        const idx = Math.min(targetH, sim.series.length - 1);
        const pt = sim.series[idx];
        if (!pt) return;
        const xPos = sx(pt.h);
        hoverLine.setAttribute('x1', xPos.toFixed(1));
        hoverLine.setAttribute('x2', xPos.toFixed(1));
        hoverLine.setAttribute('visibility', 'visible');

        const saved = Math.max(0, pt.unUsd - pt.gdUsd);
        tooltip.innerHTML =
          '<div class="mono" style="font-weight:700;margin-bottom:4px;">T+' + String(pt.h).padStart(2, '0') + 'h</div>' +
          '<div class="mono text-danger">' + escapeHtml(t('legUnguarded')) + ': ' + fmtUsd(pt.unUsd, 0) + ' (' + fmtInt(pt.unCr) + ' cr)</div>' +
          '<div class="mono text-success">' + escapeHtml(t('legGuarded')) + ': ' + fmtUsd(pt.gdUsd, 0) + ' (' + fmtInt(pt.gdCr) + ' cr)</div>' +
          '<div class="mono text-brand" style="margin-top:3px;font-weight:700;">' + (state.lang === 'en' ? 'Saved: ' : 'Ahorro: ') + fmtUsd(saved, 0) + '</div>';
        tooltip.classList.remove('hidden');
      });
      zone.addEventListener('mouseleave', function () {
        hoverLine.setAttribute('visibility', 'hidden');
        tooltip.classList.add('hidden');
      });
    }
  }

  /* ==========================================================================
     MODULE 2: 3-LAYER CIRCUIT-BREAKER LATENCY LAB (v2.5.0 + 15M WATCHDOG)
     ========================================================================== */
  const LAB_SCENARIOS = {
    custom: {
      rate: 85,
      actionType: 'standard',
      l1Applicable: true,
      isWatchdog: false,
      l1Ms: 32,
      l2Ms: 1750,
      stdmSec: 300,
      dwSec: 7200
    },
    native: {
      rate: 45,
      actionType: 'voice',
      l1Applicable: false, // Honest: unwrapped native bot relies on Layer 2!
      isWatchdog: false,
      l1Ms: null,
      l2Ms: 2200,
      stdmSec: 300,
      dwSec: 10800
    },
    watchdog: {
      rate: 60,
      actionType: 'standard',
      l1Applicable: false, // Flow forgot Layer 1 checkBudget() -> caught by 15m Zero-Touch Watchdog!
      isWatchdog: true,
      l1Ms: null,
      watchdogSec: 900,    // 15-minute scheduled sweep (FinOpsAnomalyWatchdogScheduler)
      l2Ms: 901800,        // 15 min + 1.8s Layer 2 BotVersionActivation auto-trip
      stdmSec: 300,
      dwSec: 10800         // 3h Digital Wallet lag
    },
    cascade: {
      rate: 140,
      actionType: 'trap10x',
      l1Applicable: true,
      isWatchdog: false,
      l1Ms: 41,
      l2Ms: 1950,
      stdmSec: 300,
      dwSec: 14400
    }
  };

  const lab = {
    scenario: 'custom',
    mode: 'armed', // 'armed' | 'observe'
    timers: [],
    completedData: null
  };

  function clearLabTimers() {
    lab.timers.forEach(function (id) { clearTimeout(id); });
    lab.timers = [];
  }

  function getLabActionCredits() {
    const type = document.getElementById('lab-action-type').value;
    if (type === 'voice') return RATE.CREDITS_VOICE;
    return RATE.CREDITS_STANDARD; // standard or 10x-escalated Flow/Trigger (20 cr)
  }

  function setLabMode(mode) {
    lab.mode = mode === 'observe' ? 'observe' : 'armed';
    const armedBtn = document.getElementById('lab-mode-armed');
    const obsBtn = document.getElementById('lab-mode-observe');
    if (armedBtn) {
      armedBtn.classList.toggle('active', lab.mode === 'armed');
      armedBtn.setAttribute('aria-pressed', String(lab.mode === 'armed'));
    }
    if (obsBtn) {
      obsBtn.classList.toggle('active', lab.mode === 'observe');
      obsBtn.setAttribute('aria-pressed', String(lab.mode === 'observe'));
    }
    if (lab.completedData) {
      lab.completedData.mode = lab.mode;
      renderLabCompletedState(lab.completedData, true);
    } else if (lab.timers.length === 0) {
      resetLab();
    }
  }

  function resetLab() {
    clearLabTimers();
    lab.completedData = null;
    const isEn = state.lang === 'en';
    const isWatchdog = lab.scenario === 'watchdog';
    const isObserve = lab.mode === 'observe';
    document.getElementById('lab-clock').textContent = 'T+0 ms';
    const banner = document.getElementById('lab-summary-banner');
    banner.className = isObserve ? 'callout callout-amber' : 'callout callout-info';
    if (isWatchdog) {
      banner.innerHTML = isEn
        ? '<strong>Zero-Touch 15m Watchdog Preset (' + (isObserve ? 'Observe-Only' : 'Armed') + '):</strong> <span>Simulates an agent whose Flow forgot Layer 1 <code>checkBudget()</code>. Click "Inject Traffic Spike" to watch <code>FinOpsAnomalyWatchdogScheduler</code> ' + (isObserve ? 'alert via native Bell + Admin Email while leaving the bot Active.' : 'automatically trip Layer 2 and dispatch native Bell + Admin Email.') + '</span>'
        : '<strong>Escenario Watchdog Zero-Touch 15m (' + (isObserve ? 'Observe-Only' : 'Armado') + '):</strong> <span>Simula un agente cuyo Flow olvidó Capa 1 <code>checkBudget()</code>. Pulsa "Inyectar Pico de Tráfico" para ver a <code>FinOpsAnomalyWatchdogScheduler</code> ' + (isObserve ? 'alertar vía Campana + Correo Admin dejando el bot Activo.' : 'disparar Capa 2 automáticamente y enviar Campana + Correo Admin.') + '</span>';
    } else {
      banner.innerHTML = '<strong>' + escapeHtml(t('labBannerTitle')) + '</strong> <span>' + escapeHtml(t('labBannerIdle')) + '</span>';
    }

    ['dw', 'stdm', 'l1', 'l2', 'l3'].forEach(function (k) {
      document.getElementById('lane-' + k + '-bar').style.width = '0%';
      document.getElementById('lane-' + k + '-state').textContent = isEn ? 'Standby' : 'En espera';
      document.getElementById('lane-' + k + '-leaked').textContent = k === 'l3' ? (isEn ? '0 extra cr' : '0 cr extra') : '0 cr';
      document.getElementById('lane-' + k + '-usd').textContent = 'USD 0.00';
    });

    for (let i = 1; i <= 5; i++) {
      document.getElementById('pipe-node-' + i).classList.remove('active');
    }

    document.getElementById('lab-trace-log').innerHTML =
      '<div class="trace-line muted">[' + (isEn ? 'READY' : 'LISTO') + '] ' +
      (isWatchdog
        ? (isEn ? 'Watchdog scenario armed (' + (isObserve ? 'Observe-Only' : 'Armed Auto-Trip') + '). Waiting for unwrapped agent burst...' : 'Escenario Watchdog listo (' + (isObserve ? 'Observe-Only' : 'Corte Automático Armado') + '). Esperando pico en agente sin wrapper...')
        : (isEn ? 'Waiting for traffic spike injection...' : 'Esperando inyección de pico de tráfico...')) +
      '</div>';
  }

  function appendLabTrace(cls, msg) {
    const log = document.getElementById('lab-trace-log');
    const row = document.createElement('div');
    row.className = 'trace-line ' + cls;
    row.textContent = msg;
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
  }

  function triggerLabAlertToast(d) {
    const isObserve = d.mode === 'observe';
    if (d.isWatchdog) {
      showSfAlertToast({
        variant: isObserve ? 'observe' : 'armed',
        badgeEn: isObserve ? 'WATCHDOG 15M • OBSERVE-ONLY' : 'WATCHDOG 15M • AUTO-TRIP',
        badgeEs: isObserve ? 'WATCHDOG 15M • OBSERVE-ONLY' : 'WATCHDOG 15M • CORTE AUTO',
        metaEn: isObserve
          ? 'FinOpsAnomalyWatchdogScheduler • Unwrapped agent caught @ T+15m • Alert only (Bot left Active)'
          : 'FinOpsAnomalyWatchdogScheduler -> Layer 2 BotVersionActivation = InActive @ T+15m 1.8s',
        metaEs: isObserve
          ? 'FinOpsAnomalyWatchdogScheduler • Agente sin wrapper detectado @ T+15m • Solo alerta (Bot sigue Activo)'
          : 'FinOpsAnomalyWatchdogScheduler -> Capa 2 BotVersionActivation = InActive @ T+15m 1.8s'
      });
    } else {
      showSfAlertToast({
        variant: isObserve ? 'observe' : 'safe',
        badgeEn: isObserve ? 'OBSERVE-ONLY ALERT' : 'CIRCUIT BREAKER TRIPPED',
        badgeEs: isObserve ? 'ALERTA OBSERVE-ONLY' : 'CIRCUIT BREAKER ACTIVADO',
        metaEn: isObserve
          ? 'FinOpsAlertDispatcher • Threshold crossed • Logged to FinOps_Audit_Log__c (Bot left Active)'
          : 'FinOpsAlertDispatcher • Layer 1/2 hard cap enforced (' + (d.l1Applicable ? d.l1Ms + 'ms inline + ' : '') + (d.l2Ms / 1000).toFixed(2) + 's Layer 2)',
        metaEs: isObserve
          ? 'FinOpsAlertDispatcher • Umbral superado • Registrado en FinOps_Audit_Log__c (Bot sigue Activo)'
          : 'FinOpsAlertDispatcher • Tope duro Capa 1/2 ejecutado (' + (d.l1Applicable ? d.l1Ms + 'ms inline + ' : '') + (d.l2Ms / 1000).toFixed(2) + 's Capa 2)'
      });
    }
  }

  function renderLabCompletedState(d, popToast) {
    const isEn = state.lang === 'en';
    const isObserve = d.mode === 'observe';
    const hrs = Math.round(d.dwSec / 3600);
    document.getElementById('lab-clock').textContent = 'T+' + hrs + 'h / 24h';

    if (d.isWatchdog) {
      document.getElementById('lane-l1-bar').style.width = '12%';
      document.getElementById('lane-l1-state').textContent = isEn
        ? 'Skipped (Flow omitted checkBudget() -> Watchdog catches)'
        : 'Omitido (Flow olvidó checkBudget() -> Watchdog lo detecta)';
      document.getElementById('lane-l1-leaked').textContent = isEn ? 'Unwrapped' : 'Sin Wrapper';
      document.getElementById('lane-l1-usd').textContent = isEn ? 'Watchdog fallback' : 'Respaldo Watchdog';

      document.getElementById('lane-l2-bar').style.width = isObserve ? '72%' : '100%';
      document.getElementById('lane-l2-state').textContent = isObserve
        ? (isEn ? 'WATCHDOG ALERT @ 15m (Observe-Only — Bot Active)' : 'ALERTA WATCHDOG @ 15m (Observe-Only — Bot Activo)')
        : (isEn ? 'WATCHDOG AUTO-TRIP @ 15m 1.8s (BOT INACTIVE)' : 'CORTE AUTO WATCHDOG @ 15m 1.8s (BOT INACTIVO)');
      document.getElementById('lane-l2-leaked').textContent = fmtInt(d.l2LeakedCr) + ' cr';
      document.getElementById('lane-l2-usd').textContent = fmtUsd(d.l2LeakedCr * RATE.USD_PER_CREDIT, 0);
    } else {
      if (d.l1Applicable) {
        document.getElementById('lane-l1-bar').style.width = isObserve ? '58%' : '100%';
        document.getElementById('lane-l1-state').textContent = isObserve
          ? (isEn ? 'OBSERVED @ ' + d.l1Ms + ' ms (Alert Only — Bot Active)' : 'OBSERVADO @ ' + d.l1Ms + ' ms (Solo Alerta — Bot Activo)')
          : ((isEn ? 'BLOCKED INLINE in ' : 'BLOQUEADO INLINE en ') + d.l1Ms + ' ms');
        document.getElementById('lane-l1-leaked').textContent = fmtInt(d.l1LeakedCr) + ' cr';
        document.getElementById('lane-l1-usd').textContent = fmtUsd(d.l1LeakedCr * RATE.USD_PER_CREDIT, 2);
      } else {
        document.getElementById('lane-l1-bar').style.width = '18%';
        document.getElementById('lane-l1-state').textContent = isEn ? 'N/A (Native bot unwrapped -> Layer 2)' : 'N/A (Bot nativo sin wrapper -> Capa 2)';
        document.getElementById('lane-l1-leaked').textContent = isEn ? 'Fallback L2' : 'Respaldo C2';
        document.getElementById('lane-l1-usd').textContent = isEn ? 'USD 0.00 extra' : 'USD 0.00 adicional';
      }
      document.getElementById('lane-l2-bar').style.width = isObserve ? '65%' : '100%';
      document.getElementById('lane-l2-state').textContent = isObserve
        ? (isEn ? 'ALERT ONLY @ ' + (d.l2Ms / 1000).toFixed(2) + ' s (Observe-Only)' : 'SOLO ALERTA @ ' + (d.l2Ms / 1000).toFixed(2) + ' s (Observe-Only)')
        : ((isEn ? 'BOT INACTIVE in ' : 'BOT INACTIVO en ') + (d.l2Ms / 1000).toFixed(2) + ' s');
      document.getElementById('lane-l2-leaked').textContent = fmtInt(d.l2LeakedCr) + ' cr';
      document.getElementById('lane-l2-usd').textContent = fmtUsd(d.l2LeakedCr * RATE.USD_PER_CREDIT, 2);
    }

    document.getElementById('lane-stdm-state').textContent = isEn ? 'Trace visible @ 5m (NO STOP)' : 'Traza visible a 5m (SIN FRENO)';
    document.getElementById('lane-dw-state').textContent = (isEn ? 'Passive Email @ ' : 'Correo Pasivo a ') + hrs + 'h (' + (isEn ? 'NO STOP' : 'SIN FRENO') + ')';
    document.getElementById('lane-l3-state').textContent = isEn ? 'Reconciled (0 extra cr)' : 'Conciliado (0 cr extra)';
    document.getElementById('lane-l3-leaked').textContent = isEn ? '0 extra cr' : '0 cr extra';

    const bestMwCr = d.l1Applicable ? d.l1LeakedCr : d.l2LeakedCr;
    const preventedUsd = Math.max(0, (d.dwLeakedCr - bestMwCr) * RATE.USD_PER_CREDIT);
    const rawPct = d.dwLeakedCr > 0 ? (1 - bestMwCr / d.dwLeakedCr) * 100 : 99.9;
    const pct = (bestMwCr > 0 ? Math.min(99.99, rawPct) : rawPct).toFixed(2);
    const banner = document.getElementById('lab-summary-banner');

    if (d.isWatchdog) {
      if (isObserve) {
        banner.className = 'callout callout-amber';
        banner.innerHTML = isEn
          ? '<strong>Zero-Touch 15m Watchdog Alerted (Observe-Only):</strong> Even though the Flow omitted Layer 1 <code>checkBudget()</code>, <code>FinOpsAnomalyWatchdogScheduler</code> caught the anomaly at T+15m and sent a native Salesforce Bell + Admin Email (0 HTTP callouts) while leaving the bot Active. Switch to <strong>Armed</strong> to auto-save ' + fmtUsd(preventedUsd, 0) + '!'
          : '<strong>Alerta Watchdog Zero-Touch 15m (Observe-Only):</strong> Aunque el Flow omitió Capa 1 <code>checkBudget()</code>, <code>FinOpsAnomalyWatchdogScheduler</code> detectó la anomalía en T+15m y envió Campana Salesforce + Correo Admin (0 callouts HTTP) dejando el bot Activo. ¡Cambia a <strong>Armado</strong> para ahorrar automáticamente ' + fmtUsd(preventedUsd, 0) + '!';
      } else {
        banner.className = 'callout callout-success';
        banner.innerHTML = isEn
          ? '<strong>Zero-Touch 15m Watchdog Auto-Trip Verified:</strong> Even with Layer 1 <code>checkBudget()</code> forgotten, <code>FinOpsAnomalyWatchdogScheduler</code> automatically tripped Layer 2 at T+15m 1.8s — stopping ' + pct + '% of the ' + hrs + 'h leak (' + fmtUsd(preventedUsd, 0) + ' saved) + dispatched native Bell &amp; Admin Email (0 HTTP callouts).'
          : '<strong>Corte Automático Watchdog 15m Verificado:</strong> Incluso habiendo olvidado Capa 1 <code>checkBudget()</code>, <code>FinOpsAnomalyWatchdogScheduler</code> disparó Capa 2 automáticamente en T+15m 1.8s — frenando el ' + pct + '% de la fuga de ' + hrs + 'h (' + fmtUsd(preventedUsd, 0) + ' ahorrados) + envió Campana y Correo Admin (0 callouts HTTP).';
      }
    } else if (isObserve) {
      banner.className = 'callout callout-amber';
      banner.innerHTML = isEn
        ? '<strong>Observe-Only Mode Verified (Safe Rollout):</strong> Threshold breach logged &amp; native Salesforce Bell + Admin Email dispatched (0 HTTP callouts), with zero disruption to active bots. Switch to <strong>Armed</strong> to enforce hard caps and save ' + fmtUsd(preventedUsd, 0) + '.'
        : '<strong>Modo Observe-Only Verificado (Despliegue Seguro):</strong> Incumplimiento registrado y Campana Salesforce + Correo Admin enviados (0 callouts HTTP), sin detener bots activos. Cambia a <strong>Armado</strong> para aplicar topes duros y ahorrar ' + fmtUsd(preventedUsd, 0) + '.';
    } else {
      banner.className = 'callout callout-success';
      banner.innerHTML = isEn
        ? '<strong>Cutoff Verified:</strong> MeterWard stopped ' + pct + '% of the spike (' + fmtUsd(preventedUsd, 0) + ' saved vs Digital Wallet ' + hrs + 'h delay) using <strong>0 extra Flex Credits</strong> + dispatched native Bell &amp; Admin Email.'
        : '<strong>Freno Verificado:</strong> MeterWard detuvo el ' + pct + '% del pico (' + fmtUsd(preventedUsd, 0) + ' ahorrados frente al retraso de ' + hrs + 'h de Digital Wallet) usando <strong>0 Flex Credits adicionales</strong> + envió Campana y Correo Admin.';
    }

    if (popToast) {
      triggerLabAlertToast(d);
    }
  }

  function injectLabSpike() {
    resetLab();
    const cfg = LAB_SCENARIOS[lab.scenario];
    const mode = lab.mode;
    const isObserve = mode === 'observe';
    const rate = Number(document.getElementById('lab-rate').value);
    const crPerAction = getLabActionCredits();
    const crPerSec = rate * crPerAction;

    // Exact leaked credits before each lane reacts (honest math!)
    const l1LeakedCr = cfg.l1Applicable ? Math.round((cfg.l1Ms / 1000) * crPerSec) : null;
    const l2LeakedCr = Math.round((cfg.l2Ms / 1000) * crPerSec);
    const stdmLeakedCr = Math.round(cfg.stdmSec * crPerSec);
    const dwLeakedCr = Math.round(cfg.dwSec * crPerSec);

    const logEl = document.getElementById('lab-trace-log');
    logEl.innerHTML = '';

    const completedPayload = {
      isWatchdog: Boolean(cfg.isWatchdog),
      mode: mode,
      l1Applicable: cfg.l1Applicable,
      l1Ms: cfg.l1Ms,
      l2Ms: cfg.l2Ms,
      dwSec: cfg.dwSec,
      l1LeakedCr: l1LeakedCr,
      l2LeakedCr: l2LeakedCr,
      dwLeakedCr: dwLeakedCr
    };

    const steps = cfg.isWatchdog ? [
      {
        delay: 50,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('lab-clock').textContent = 'T+0 ms';
          appendLabTrace('crit', isEn
            ? '[T+0 ms] UNWRAPPED AGENT BURST: ' + rate + ' actions/sec x ' + crPerAction + ' cr = ' + fmtInt(crPerSec) + ' cr/sec (' + fmtUsd(crPerSec * RATE.USD_PER_CREDIT, 2) + '/sec) — Flow omitted Layer 1 checkBudget()!'
            : '[T+0 ms] PICO EN AGENTE SIN WRAPPER: ' + rate + ' acciones/seg × ' + crPerAction + ' cr = ' + fmtInt(crPerSec) + ' cr/seg (' + fmtUsd(crPerSec * RATE.USD_PER_CREDIT, 2) + '/seg) — ¡El Flow olvidó Capa 1 checkBudget()!');
          document.getElementById('lane-dw-state').textContent = isEn ? 'Blind (pipeline lag)...' : 'Ciego (retraso pipeline)...';
          document.getElementById('lane-stdm-state').textContent = isEn ? 'Waiting 5m refresh...' : 'Esperando refresco 5m...';
        }
      },
      {
        delay: 420,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('lab-clock').textContent = 'T+45 ms';
          document.getElementById('lane-l1-bar').style.width = '12%';
          document.getElementById('lane-l1-state').textContent = isEn
            ? 'Skipped (Flow omitted checkBudget() -> Watchdog catches)'
            : 'Omitido (Flow olvidó checkBudget() -> Watchdog lo detecta)';
          document.getElementById('lane-l1-leaked').textContent = isEn ? 'Unwrapped' : 'Sin Wrapper';
          document.getElementById('lane-l1-usd').textContent = isEn ? 'Watchdog fallback' : 'Respaldo Watchdog';
          appendLabTrace('warn', isEn
            ? '[T+45 ms] LAYER 1 BYPASSED: Developer forgot MeterWard_Budget_Check_Subflow / checkBudget() in Flow Builder -> Zero-Touch 15m Watchdog safety net stands guard.'
            : '[T+45 ms] CAPA 1 OMITIDA: El desarrollador olvidó MeterWard_Budget_Check_Subflow / checkBudget() en Flow Builder -> la red de seguridad Watchdog Zero-Touch 15m permanece vigilante.');
        }
      },
      {
        delay: 1000,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('lab-clock').textContent = 'T+5 min';
          document.getElementById('lane-stdm-bar').style.width = '78%';
          document.getElementById('lane-stdm-state').textContent = isEn ? 'Trace visible @ 5m (NO STOP)' : 'Traza visible a 5m (SIN FRENO)';
          document.getElementById('lane-stdm-leaked').textContent = fmtInt(stdmLeakedCr) + ' cr';
          document.getElementById('lane-stdm-usd').textContent = fmtUsd(stdmLeakedCr * RATE.USD_PER_CREDIT, 0);
          appendLabTrace('warn', isEn
            ? '[T+5 min] Native STDM refreshed (' + fmtInt(stdmLeakedCr) + ' cr burned) — telemetry only, zero circuit breaker.'
            : '[T+5 min] STDM nativo actualizado (' + fmtInt(stdmLeakedCr) + ' cr quemados) — solo telemetría, cero circuit breaker.');
        }
      },
      {
        delay: 1700,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('lab-clock').textContent = isObserve ? 'T+15 min' : 'T+15m 1.8s';
          document.getElementById('pipe-node-2').classList.add('active');
          document.getElementById('pipe-node-5').classList.add('active');
          document.getElementById('lane-l2-leaked').textContent = fmtInt(l2LeakedCr) + ' cr';
          document.getElementById('lane-l2-usd').textContent = fmtUsd(l2LeakedCr * RATE.USD_PER_CREDIT, 0);

          if (isObserve) {
            document.getElementById('lane-l2-bar').style.width = '72%';
            document.getElementById('lane-l2-state').textContent = isEn
              ? 'WATCHDOG ALERT @ 15m (Observe-Only — Bot Active)'
              : 'ALERTA WATCHDOG @ 15m (Observe-Only — Bot Activo)';
            appendLabTrace('warn', isEn
              ? '[T+15 min] WATCHDOG SCAN: FinOpsAnomalyWatchdogScheduler detected unwrapped agent spike (' + fmtInt(l2LeakedCr) + ' cr). Mode=OBSERVE_ONLY -> Bot left Active.'
              : '[T+15 min] ESCANEO WATCHDOG: FinOpsAnomalyWatchdogScheduler detectó pico en agente sin wrapper (' + fmtInt(l2LeakedCr) + ' cr). Modo=OBSERVE_ONLY -> Bot sigue Activo.');
            appendLabTrace('info', isEn
              ? '[T+15m 0.2s] FinOpsAlertDispatcher -> Messaging.CustomNotification (Bell) + Admin Email dispatched (0 HTTP callouts, BYO-DAST exempt).'
              : '[T+15m 0.2s] FinOpsAlertDispatcher -> Messaging.CustomNotification (Campana) + Correo Admin enviados (0 callouts HTTP, exento BYO-DAST).');
          } else {
            document.getElementById('pipe-node-3').classList.add('active');
            document.getElementById('pipe-node-4').classList.add('active');
            document.getElementById('lane-l2-bar').style.width = '100%';
            document.getElementById('lane-l2-state').textContent = isEn
              ? 'WATCHDOG AUTO-TRIP @ 15m 1.8s (BOT INACTIVE)'
              : 'CORTE AUTO WATCHDOG @ 15m 1.8s (BOT INACTIVO)';
            appendLabTrace('ok', isEn
              ? '[T+15 min] WATCHDOG SCAN: FinOpsAnomalyWatchdogScheduler caught unwrapped agent burn (' + fmtInt(l2LeakedCr) + ' cr) -> published FinOps_Circuit_Trip__e!'
              : '[T+15 min] ESCANEO WATCHDOG: FinOpsAnomalyWatchdogScheduler detectó fuga sin wrapper (' + fmtInt(l2LeakedCr) + ' cr) -> ¡publicó FinOps_Circuit_Trip__e!');
            appendLabTrace('ok', isEn
              ? '[T+15m 1.8s] LAYER 2 AUTO-TRIP: AgentKillSwitchQueueable -> BotVersionActivationStatus.InActive + FinOpsAlertDispatcher (Bell + Email, 0 HTTP callouts).'
              : '[T+15m 1.8s] CORTE AUTO CAPA 2: AgentKillSwitchQueueable -> BotVersionActivationStatus.InActive + FinOpsAlertDispatcher (Campana + Correo, 0 callouts HTTP).');
          }
          triggerLabAlertToast(completedPayload);
        }
      },
      {
        delay: 2550,
        fn: function () {
          const isEn = state.lang === 'en';
          const hrs = Math.round(cfg.dwSec / 3600);
          document.getElementById('lane-dw-bar').style.width = '100%';
          document.getElementById('lane-dw-leaked').textContent = fmtInt(dwLeakedCr) + ' cr';
          document.getElementById('lane-dw-usd').textContent = fmtUsd(dwLeakedCr * RATE.USD_PER_CREDIT, 0);
          document.getElementById('lane-l3-bar').style.width = '100%';
          document.getElementById('lane-l3-usd').textContent = 'USD 0.00';

          appendLabTrace('crit', isEn
            ? '[T+' + hrs + 'h] Native Digital Wallet passive email arrived AFTER ' + fmtInt(dwLeakedCr) + ' cr (' + fmtUsd(dwLeakedCr * RATE.USD_PER_CREDIT, 0) + ') leaked without a hard stop.'
            : '[T+' + hrs + 'h] El correo pasivo de Digital Wallet llegó DESPUÉS de fugar ' + fmtInt(dwLeakedCr) + ' cr (' + fmtUsd(dwLeakedCr * RATE.USD_PER_CREDIT, 0) + ') sin tope duro.');
          appendLabTrace('ok', isEn
            ? '[T+24h] LAYER 3 FORENSIC: DigitalWalletTelemetryService reconciled TenantEnrichedUsageEvent__dll + wrote FinOps_Audit_Log__c (0 extra credits).'
            : '[T+24h] CAPA 3 FORENSE: DigitalWalletTelemetryService concilió TenantEnrichedUsageEvent__dll y registró FinOps_Audit_Log__c (0 créditos extra).');

          lab.completedData = completedPayload;
          renderLabCompletedState(lab.completedData, false);
        }
      }
    ] : [
      {
        delay: 50,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('lab-clock').textContent = 'T+0 ms';
          appendLabTrace('crit', isEn
            ? '[T+0 ms] BURST INJECTED: ' + rate + ' actions/sec x ' + crPerAction + ' cr = ' + fmtInt(crPerSec) + ' Flex Credits/sec (' + fmtUsd(crPerSec * RATE.USD_PER_CREDIT, 2) + '/sec)'
            : '[T+0 ms] PICO INYECTADO: ' + rate + ' acciones/seg × ' + crPerAction + ' cr = ' + fmtInt(crPerSec) + ' Flex Credits/seg (' + fmtUsd(crPerSec * RATE.USD_PER_CREDIT, 2) + '/seg)');
          document.getElementById('lane-dw-state').textContent = isEn ? 'Blind (pipeline lag)...' : 'Ciego (retraso pipeline)...';
          document.getElementById('lane-stdm-state').textContent = isEn ? 'Waiting 5m refresh...' : 'Esperando refresco 5m...';
        }
      },
      {
        delay: 320,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('pipe-node-1').classList.add('active');
          if (cfg.l1Applicable) {
            document.getElementById('lab-clock').textContent = 'T+' + cfg.l1Ms + ' ms';
            document.getElementById('lane-l1-bar').style.width = isObserve ? '58%' : '100%';
            document.getElementById('lane-l1-state').textContent = isObserve
              ? (isEn ? 'OBSERVED @ ' + cfg.l1Ms + ' ms (Alert Only — Bot Active)' : 'OBSERVADO @ ' + cfg.l1Ms + ' ms (Solo Alerta — Bot Activo)')
              : ((isEn ? 'BLOCKED INLINE in ' : 'BLOQUEADO INLINE en ') + cfg.l1Ms + ' ms');
            document.getElementById('lane-l1-leaked').textContent = fmtInt(l1LeakedCr) + ' cr';
            document.getElementById('lane-l1-usd').textContent = fmtUsd(l1LeakedCr * RATE.USD_PER_CREDIT, 2);
            appendLabTrace(isObserve ? 'warn' : 'ok', isObserve
              ? (isEn
                ? '[T+' + cfg.l1Ms + ' ms] LAYER 1 OBSERVE-ONLY: MeterWard_Budget_Check_Subflow detected OVER_CAP -> allowed execution & queued native alert.'
                : '[T+' + cfg.l1Ms + ' ms] CAPA 1 OBSERVE-ONLY: MeterWard_Budget_Check_Subflow detectó OVER_CAP -> permitió ejecución y encoló alerta nativa.')
              : (isEn
                ? '[T+' + cfg.l1Ms + ' ms] LAYER 1 TRIP: FinOpsGuardrailService.checkBudget() -> Cache.Org.get(local.FinOpsGuard) = OVER_CAP. Action short-circuited! 0 extra Flex Credits.'
                : '[T+' + cfg.l1Ms + ' ms] CORTE CAPA 1: FinOpsGuardrailService.checkBudget() -> Cache.Org.get(local.FinOpsGuard) = OVER_CAP. ¡Acción cortocircuitada! 0 Flex Credits extra.'));
          } else {
            document.getElementById('lab-clock').textContent = 'T+48 ms';
            document.getElementById('lane-l1-bar').style.width = '18%';
            document.getElementById('lane-l1-state').textContent = isEn ? 'N/A (Native bot unwrapped -> Layer 2)' : 'N/A (Bot nativo sin wrapper -> Capa 2)';
            document.getElementById('lane-l1-leaked').textContent = isEn ? 'Fallback L2' : 'Respaldo C2';
            document.getElementById('lane-l1-usd').textContent = isEn ? 'USD 0.00 extra' : 'USD 0.00 adicional';
            appendLabTrace('warn', isEn
              ? '[T+48 ms] LAYER 1 HONEST HANDOFF: Unwrapped native Agentforce bot bypassed SDK wrapper -> escalating immediately to Layer 2 Event Kill-Switch.'
              : '[T+48 ms] RELEVO HONESTO CAPA 1: Bot nativo Agentforce sin wrapper SDK -> escalando inmediatamente al Kill-Switch por Evento Capa 2.');
          }
          document.getElementById('pipe-node-2').classList.add('active');
          appendLabTrace('info', isEn
            ? '[T+49 ms] EventBus.publish(FinOps_Usage_Pulse__e) -> async aggregation (zero UNABLE_TO_LOCK_ROW).'
            : '[T+49 ms] EventBus.publish(FinOps_Usage_Pulse__e) -> agregación asíncrona (cero UNABLE_TO_LOCK_ROW).');
        }
      },
      {
        delay: 850,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('pipe-node-3').classList.add('active');
          document.getElementById('lab-clock').textContent = 'T+320 ms';
          document.getElementById('lane-l2-bar').style.width = '48%';
          document.getElementById('lane-l2-state').textContent = isObserve
            ? (isEn ? 'Dispatching native alert...' : 'Enviando alerta nativa...')
            : (isEn ? 'Queueable enqueued...' : 'Queueable encolado...');
          appendLabTrace('info', isEn
            ? '[T+320 ms] FinOps_Circuit_Trip__e -> FinOpsCircuitTripTrigger ' + (isObserve ? 'invoked FinOpsAlertDispatcher (Observe-Only).' : 'enqueued AgentKillSwitchQueueable (no MIXED_DML_OPERATION).')
            : '[T+320 ms] FinOps_Circuit_Trip__e -> FinOpsCircuitTripTrigger ' + (isObserve ? 'invocó FinOpsAlertDispatcher (Observe-Only).' : 'encoló AgentKillSwitchQueueable (sin MIXED_DML_OPERATION).'));
        }
      },
      {
        delay: 1450,
        fn: function () {
          const isEn = state.lang === 'en';
          if (!isObserve) document.getElementById('pipe-node-4').classList.add('active');
          document.getElementById('pipe-node-5').classList.add('active');
          document.getElementById('lab-clock').textContent = 'T+' + (cfg.l2Ms / 1000).toFixed(2) + ' s';
          document.getElementById('lane-l2-bar').style.width = isObserve ? '65%' : '100%';
          document.getElementById('lane-l2-state').textContent = isObserve
            ? (isEn ? 'ALERT ONLY @ ' + (cfg.l2Ms / 1000).toFixed(2) + ' s (Observe-Only)' : 'SOLO ALERTA @ ' + (cfg.l2Ms / 1000).toFixed(2) + ' s (Observe-Only)')
            : ((isEn ? 'BOT INACTIVE in ' : 'BOT INACTIVO en ') + (cfg.l2Ms / 1000).toFixed(2) + ' s');
          document.getElementById('lane-l2-leaked').textContent = fmtInt(l2LeakedCr) + ' cr';
          document.getElementById('lane-l2-usd').textContent = fmtUsd(l2LeakedCr * RATE.USD_PER_CREDIT, 2);
          appendLabTrace(isObserve ? 'warn' : 'ok', isObserve
            ? (isEn
              ? '[T+' + cfg.l2Ms + ' ms] OBSERVE-ONLY ALERT: Messaging.CustomNotification (Bell) + Admin Email dispatched (0 HTTP callouts, BYO-DAST exempt). Bot left Active.'
              : '[T+' + cfg.l2Ms + ' ms] ALERTA OBSERVE-ONLY: Messaging.CustomNotification (Campana) + Correo Admin enviados (0 callouts HTTP, exento BYO-DAST). Bot sigue Activo.')
            : (isEn
              ? '[T+' + cfg.l2Ms + ' ms] LAYER 2 KILL-SWITCH: BotVersionActivation = InActive + FinOpsAlertDispatcher (Bell + Admin Email, 0 HTTP callouts).'
              : '[T+' + cfg.l2Ms + ' ms] KILL-SWITCH CAPA 2: BotVersionActivation = InActive + FinOpsAlertDispatcher (Campana + Correo Admin, 0 callouts HTTP).'));
          triggerLabAlertToast(completedPayload);
        }
      },
      {
        delay: 2100,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('lab-clock').textContent = 'T+5 min';
          document.getElementById('lane-stdm-bar').style.width = '78%';
          document.getElementById('lane-stdm-state').textContent = isEn ? 'Trace visible @ 5m (NO STOP)' : 'Traza visible a 5m (SIN FRENO)';
          document.getElementById('lane-stdm-leaked').textContent = fmtInt(stdmLeakedCr) + ' cr';
          document.getElementById('lane-stdm-usd').textContent = fmtUsd(stdmLeakedCr * RATE.USD_PER_CREDIT, 0);
          appendLabTrace('warn', isEn
            ? '[T+5 min] Native STDM Observability refreshed. Without MeterWard, ' + fmtInt(stdmLeakedCr) + ' cr (' + fmtUsd(stdmLeakedCr * RATE.USD_PER_CREDIT, 0) + ') already burned — still NO hard stop.'
            : '[T+5 min] Observabilidad STDM nativa actualizada. Sin MeterWard ya se quemaron ' + fmtInt(stdmLeakedCr) + ' cr (' + fmtUsd(stdmLeakedCr * RATE.USD_PER_CREDIT, 0) + ') — aún SIN tope duro.');
        }
      },
      {
        delay: 2750,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('pipe-node-5').classList.add('active');
          const hrs = Math.round(cfg.dwSec / 3600);
          document.getElementById('lane-dw-bar').style.width = '100%';
          document.getElementById('lane-dw-leaked').textContent = fmtInt(dwLeakedCr) + ' cr';
          document.getElementById('lane-dw-usd').textContent = fmtUsd(dwLeakedCr * RATE.USD_PER_CREDIT, 0);

          document.getElementById('lane-l3-bar').style.width = '100%';
          document.getElementById('lane-l3-usd').textContent = 'USD 0.00';

          appendLabTrace('crit', isEn
            ? '[T+' + hrs + 'h] Native Digital Wallet alert fired AFTER ' + fmtInt(dwLeakedCr) + ' cr (' + fmtUsd(dwLeakedCr * RATE.USD_PER_CREDIT, 0) + ') leaked into arrears overages.'
            : '[T+' + hrs + 'h] Alerta nativa de Digital Wallet disparada DESPUÉS de fugar ' + fmtInt(dwLeakedCr) + ' cr (' + fmtUsd(dwLeakedCr * RATE.USD_PER_CREDIT, 0) + ') en overages.');
          appendLabTrace('ok', isEn
            ? '[T+24h] LAYER 3 FORENSIC: DigitalWalletTelemetryService reconciled TenantEnrichedUsageEvent__dll + wrote FinOps_Audit_Log__c (WITH USER_MODE, 0 extra credits).'
            : '[T+24h] CAPA 3 FORENSE: DigitalWalletTelemetryService concilió TenantEnrichedUsageEvent__dll y registró FinOps_Audit_Log__c (WITH USER_MODE, 0 créditos extra).');

          lab.completedData = completedPayload;
          renderLabCompletedState(lab.completedData, false);
        }
      }
    ];

    steps.forEach(function (st) {
      lab.timers.push(setTimeout(st.fn, st.delay));
    });
  }

  /* ==========================================================================
     MODULE 3: PRE-DEPLOY CI/CD CREDIT-DIFF & SANDBOX ESTIMATOR
     ========================================================================== */
  const PR_PRESETS = {
    pr418: {
      titleEs: 'PR #418 — Enriquecimiento automático de Leads vía Prompt Flow al guardar',
      titleEn: 'PR #418 — Auto-enrich Lead records via Agentforce Prompt Flow on every save',
      branch: 'feat/auto-enrich-lead-prompt-flow',
      files: 'Auto_Enrich_Lead_On_Save.flow-meta.xml, LeadTriggerHandler.cls',
      invocations: 45000,
      sandboxRuns: 18000,
      actionType: 'prompt',
      trap10x: true,
      loopRisk: false,
      wrapped: false,
      diff: [
        '@@ Auto_Enrich_Lead_On_Save.flow-meta.xml @@',
        '- <triggerType>RecordAfterSave</triggerType>',
        '- <filterFormula>TRUE</filterFormula> <!-- Fires on EVERY Lead edit! 10x Trap -->',
        '+ <filterFormula>ISNEW() || ISCHANGED({!$Record.Company})</filterFormula>',
        '+ <subflows><flowName>MeterWard_Budget_Check_Subflow</flowName></subflows>',
        '@@ LeadTriggerHandler.cls @@',
        '- Invocable.Action.createCustomAction(\'generatePromptResponse\', \'Lead_Enrich\').invoke();',
        '+ FinOpsGuardrailService.GuardrailRequest gReq = new FinOpsGuardrailService.GuardrailRequest();',
        '+ gReq.botApiName = \'Lead_Enrich_Agent\';',
        '+ gReq.actionUnits = 1;',
        '+ if (FinOpsGuardrailService.checkBudget(gReq).allowed) {',
        '+     Invocable.Action.createCustomAction(\'generatePromptResponse\', \'Lead_Enrich\').invoke();',
        '+ }'
      ]
    },
    pr422: {
      titleEs: 'PR #422 — Reintento Queueable de clasificación de Casos con escalado Voz',
      titleEn: 'PR #422 — Case triage Queueable retry handler with Voice escalation',
      branch: 'fix/case-triage-queueable-retry',
      files: 'CaseTriageAgentQueueable.cls, CaseTriageAction.genAiFunction-meta.xml',
      invocations: 28000,
      sandboxRuns: 14000,
      actionType: 'voice',
      trap10x: false,
      loopRisk: true,
      wrapped: false,
      diff: [
        '@@ CaseTriageAgentQueueable.cls @@',
        '- } catch (Exception ex) {',
        '-     System.enqueueJob(new CaseTriageAgentQueueable(this.caseIds)); // UNBOUNDED LOOP!',
        '- }',
        '+ } catch (Exception ex) {',
        '+     FinOpsGuardrailService.GuardrailRequest gReq = new FinOpsGuardrailService.GuardrailRequest();',
        '+     gReq.botApiName = \'Case_Triage\';',
        '+     gReq.actionUnits = this.caseIds.size();',
        '+     if (this.retryCount < 2 && FinOpsGuardrailService.checkBudget(gReq).allowed) {',
        '+         System.enqueueJob(new CaseTriageAgentQueueable(this.caseIds, this.retryCount + 1));',
        '+     }',
        '+ }'
      ]
    },
    pr431: {
      titleEs: 'PR #431 — Data Stream Orders cada 15 min 24/7 + carga QA Sandbox',
      titleEn: 'PR #431 — Orders Data Stream every 15m 24/7 + uncapped Sandbox QA load',
      branch: 'chore/data360-orders-stream-15min',
      files: 'Orders_RealTime_Sync.dataStream-meta.xml, VIP_Score_Calc.calculatedInsight-meta.xml',
      invocations: 14000,
      sandboxRuns: 25000,
      actionType: 'standard',
      trap10x: false,
      loopRisk: false,
      wrapped: false,
      diff: [
        '@@ Orders_RealTime_Sync.dataStream-meta.xml @@',
        '- <refreshFrequency>EVERY_15_MINUTES</refreshFrequency> <!-- 64% off-hours idle burn -->',
        '+ <refreshFrequency>BUSINESS_HOURS_HOURLY</refreshFrequency>',
        '+ <sandboxThrottleCap>2500</sandboxThrottleCap> <!-- Prevents USD 2,000 blind Sandbox leak -->'
      ]
    },
    pr439: {
      titleEs: 'PR #439 — Acción consulta de pedidos con Guardrail <50ms y pre-filtro',
      titleEn: 'PR #439 — Guarded Order Status action with <50ms wrapper & deterministic pre-filter',
      branch: 'feat/order-status-guarded-action',
      files: 'OrderStatusGuardAction.cls, OrderStatusGuardActionTest.cls',
      invocations: 18000,
      sandboxRuns: 3000,
      actionType: 'standard',
      trap10x: false,
      loopRisk: false,
      wrapped: true,
      diff: [
        '@@ OrderStatusGuardAction.cls @@',
        '+ // Verified FinOps Compliant (Exit Code 0)',
        '+ FinOpsGuardrailService.GuardrailRequest gReq = new FinOpsGuardrailService.GuardrailRequest();',
        '+ gReq.botApiName = \'Order_Bot\';',
        '+ gReq.actionUnits = ids.size();',
        '+ FinOpsGuardrailService.GuardrailDecision d = FinOpsGuardrailService.checkBudget(gReq);',
        '+ if (!d.allowed) { return OrderStatusFallback.staticDeterministicResponse(req); }',
        '+ List<Order> orders = [SELECT Id, Status FROM Order WHERE Id IN :ids WITH USER_MODE];'
      ]
    },
    custom: {
      titleEs: 'PR Personalizado — Simulación Interactiva de Impacto en Flex Credits',
      titleEn: 'Custom PR — Interactive Flex Credits What-If Estimation',
      branch: 'custom/what-if-finops-gate',
      files: 'CustomFlow.flow-meta.xml, CustomAgentAction.cls',
      invocations: 35000,
      sandboxRuns: 10000,
      actionType: 'standard',
      trap10x: true,
      loopRisk: false,
      wrapped: false,
      diff: [
        '@@ Recommended MeterWard Pattern @@',
        '- // Direct unguarded Agentforce / Prompt invocation',
        '+ FinOpsGuardrailService.GuardrailRequest gReq = new FinOpsGuardrailService.GuardrailRequest();',
        '+ gReq.botApiName = AGENT_API_NAME;',
        '+ gReq.actionUnits = 1;',
        '+ if (FinOpsGuardrailService.checkBudget(gReq).allowed) {',
        '+     // Execute metered Agentforce action inside hard cap (<50ms cache check)',
        '+ }'
      ]
    }
  };

  let activePrKey = 'pr418';

  function applyPrPreset(key) {
    const cfg = PR_PRESETS[key];
    if (!cfg) return;
    activePrKey = key;
    document.querySelectorAll('[data-pr]').forEach(function (btn) {
      const active = btn.dataset.pr === key;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    document.getElementById('pr-invocations').value = cfg.invocations;
    document.getElementById('pr-sandbox-runs').value = cfg.sandboxRuns;
    document.getElementById('pr-action-type').value = cfg.actionType;
    document.getElementById('pr-trap10x').checked = cfg.trap10x;
    document.getElementById('pr-loop-risk').checked = cfg.loopRisk;
    document.getElementById('pr-wrapped').checked = cfg.wrapped;
    renderCicdAnalysis();
  }

  function renderCicdAnalysis() {
    const isEn = state.lang === 'en';
    const perMo = isEn ? ' /m' : ' /mes';
    const perYr = isEn ? ' /yr' : ' /año';
    const cfg = PR_PRESETS[activePrKey] || PR_PRESETS.custom;
    const inv = Number(document.getElementById('pr-invocations').value);
    const sbxRuns = Number(document.getElementById('pr-sandbox-runs').value);
    const actionType = document.getElementById('pr-action-type').value;
    const trap10x = document.getElementById('pr-trap10x').checked;
    const loopRisk = document.getElementById('pr-loop-risk').checked;
    const wrapped = document.getElementById('pr-wrapped').checked;

    document.getElementById('pr-invocations-val').textContent = fmtInt(inv);
    document.getElementById('pr-sandbox-runs-val').textContent = fmtInt(sbxRuns);

    // Rate card math
    let baseCr = RATE.CREDITS_STANDARD;
    if (actionType === 'voice') baseCr = RATE.CREDITS_VOICE;
    if (actionType === 'prompt') baseCr = RATE.CREDITS_SIMPLE_PROMPT;

    let effectiveProdCrPerCall = baseCr;
    if (trap10x) {
      effectiveProdCrPerCall = actionType === 'prompt' ? RATE.CREDITS_STANDARD : baseCr + 18;
    }

    const loopMult = loopRisk ? (wrapped ? 1.15 : 3.2) : 1.0;
    const wrapEfficiency = wrapped ? 0.72 : 1.0;

    const prodCreditsMo = Math.round(inv * effectiveProdCrPerCall * loopMult * wrapEfficiency);
    const prodUsdMo = prodCreditsMo * RATE.USD_PER_CREDIT;

    const sbxCreditsMo = sbxRuns * RATE.CREDITS_SANDBOX;
    const sbxUsdMo = sbxCreditsMo * RATE.USD_PER_CREDIT;

    const combinedAnnualUsd = (prodUsdMo + sbxUsdMo) * 12;

    const optimalProdCreditsMo = Math.round(inv * baseCr * 0.72);
    const optimalSbxCreditsMo = Math.round(Math.min(sbxRuns, 3000) * RATE.CREDITS_SANDBOX);
    const savingsAnnualUsd = Math.max(0, ((prodCreditsMo - optimalProdCreditsMo) + (sbxCreditsMo - optimalSbxCreditsMo)) * RATE.USD_PER_CREDIT * 12);

    // Verdict logic (honest: wrapped PRs with bounded Sandbox & no traps/loops PASS cleanly!)
    let verdict = 'PASS';
    let exitCode = 0;
    if ((trap10x && !wrapped) || (loopRisk && !wrapped) || prodUsdMo >= 3500) {
      verdict = 'BLOCK';
      exitCode = 1;
    } else if (!wrapped || trap10x || loopRisk || sbxUsdMo >= 800 || prodUsdMo >= 2500) {
      verdict = 'WARN';
      exitCode = 0;
    }

    // Header
    document.getElementById('pr-branch').textContent = cfg.branch;
    document.getElementById('pr-files').textContent = cfg.files;
    document.getElementById('pr-title').textContent = isEn ? cfg.titleEn : cfg.titleEs;

    const vBadge = document.getElementById('pr-verdict-badge');
    vBadge.textContent = verdict;
    vBadge.className = 'verdict-badge ' + verdict.toLowerCase();
    document.getElementById('pr-exit-code').textContent = (isEn ? 'CI Exit Code: ' : 'Código de Salida CI: ') + exitCode;

    // Cost Cards
    document.getElementById('pr-prod-usd').textContent = fmtUsd(prodUsdMo, 0) + perMo;
    document.getElementById('pr-delta-credits').textContent = '+' + fmtInt(prodCreditsMo) + ' Flex Credits' + perMo;
    document.getElementById('pr-sandbox-usd').textContent = fmtUsd(sbxUsdMo, 0) + perMo;
    document.getElementById('pr-sandbox-credits').textContent = fmtInt(sbxCreditsMo) + (isEn ? ' cr • Blind in Digital Wallet' : ' cr • Invisible en Digital Wallet');
    document.getElementById('pr-annual-usd').textContent = fmtUsd(combinedAnnualUsd, 0) + perYr;
    document.getElementById('pr-meterward-savings').textContent =
      savingsAnnualUsd > 0
        ? fmtUsd(savingsAnnualUsd, 0) + perYr
        : (isEn ? 'Optimal (-28%)' : 'Óptimo (-28%)');

    // Findings
    const findings = [];
    if (trap10x) {
      findings.push({
        sev: 'critical',
        code: 'MeterWard-FLOW-10X',
        title: isEn ? '10x Flow / Trigger Cost Escalation Trap' : 'Trampa 10x de Escalación Flow / Trigger',
        body: isEn
          ? 'Automation escalates USD 0.01 (2 cr) record updates into USD 0.10 (20 cr) metered Agentforce actions without ISCHANGED() entry guard.'
          : 'La automatización escala actualizaciones de USD 0.01 (2 cr) a acciones Agentforce de USD 0.10 (20 cr) sin filtro ISCHANGED().'
      });
    }
    if (loopRisk) {
      findings.push({
        sev: 'critical',
        code: 'MeterWard-APEX-LOOP',
        title: isEn ? 'Unbounded Queueable / Recursion Burn Risk' : 'Riesgo de Bucle Queueable / Recursión Sin Tope',
        body: isEn
          ? 'Async retry or Flow loop lacks max-retry ceiling and FinOps circuit check. Single error spike multiplies monthly burn >3x.'
          : 'Reintento asíncrono o bucle en Flow sin techo de reintentos ni verificación de circuito FinOps. Un fallo multiplica el consumo >3x.'
      });
    }
    if (sbxUsdMo >= 500) {
      findings.push({
        sev: 'warn',
        code: 'MeterWard-SBX-BLIND',
        title: isEn ? 'Unmonitored Sandbox Flex Credit Leak (16 cr/action)' : 'Fuga de Flex Credits en Sandbox (16 cr/acción)',
        body: isEn
          ? fmtInt(sbxRuns) + ' QA runs burn ' + fmtUsd(sbxUsdMo, 0) + '/mo (' + fmtInt(sbxCreditsMo) + ' cr). Salesforce Digital Wallet is 100% blind in Sandboxes.'
          : fmtInt(sbxRuns) + ' pruebas QA queman ' + fmtUsd(sbxUsdMo, 0) + '/mes (' + fmtInt(sbxCreditsMo) + ' cr). Digital Wallet no opera en Sandboxes.'
      });
    }
    if (!wrapped) {
      findings.push({
        sev: 'warn',
        code: 'MeterWard-NO-GUARD',
        title: isEn ? 'Missing FinOpsGuardrailService.checkBudget() Wrapper' : 'Falta Wrapper FinOpsGuardrailService.checkBudget()',
        body: isEn
          ? 'Action cannot be short-circuited in <50ms by Layer 1 Platform Cache. Add 2-line guardrail before production deploy.'
          : 'La acción no puede frenarse en <50ms desde Platform Cache Capa 1. Añade el wrapper de 2 líneas antes de desplegar.'
      });
    }
    if (findings.length === 0) {
      findings.push({
        sev: 'pass',
        code: 'MeterWard-PASS-2GP',
        title: isEn ? 'FinOps Guardrails & Deterministic Pre-Filter Verified' : 'Guardrails FinOps y Pre-Filtro Determinista Verificados',
        body: isEn
          ? 'Layer 1 checkBudget() present (<50ms, 0 extra Flex Credits), WITH USER_MODE enforced, Sandbox load bounded. Safe to merge.'
          : 'Capa 1 checkBudget() presente (<50ms, 0 Flex Credits extra), WITH USER_MODE aplicado y carga Sandbox acotada. Aprobado para merge.'
      });
    }

    const listEl = document.getElementById('pr-findings-list');
    listEl.innerHTML = findings.map(function (f) {
      const badgeCls = f.sev === 'critical' ? 'badge-danger' : (f.sev === 'warn' ? 'badge-amber' : 'badge-success');
      return '<div class="finding-card ' + f.sev + '">' +
        '<div class="finding-head"><strong>' + escapeHtml(f.title) + '</strong><span class="badge ' + badgeCls + ' mono">' + escapeHtml(f.code) + '</span></div>' +
        '<p>' + escapeHtml(f.body) + '</p>' +
        '</div>';
    }).join('');

    // Render syntax-highlighted diff
    const diffEl = document.getElementById('pr-diff-code');
    diffEl.innerHTML = cfg.diff.map(function (line) {
      if (line.startsWith('-')) return '<span class="diff-del">' + escapeHtml(line) + '</span>';
      if (line.startsWith('+')) return '<span class="diff-add">' + escapeHtml(line) + '</span>';
      return '<span>' + escapeHtml(line) + '</span>\n';
    }).join('');

    // GitHub PR Bot Markdown comment (EN & ES)
    const md = isEn ? [
      '### MeterWard FinOps Guard — Pre-Deploy Credit-Diff Report',
      '| Metric | Sandbox (16 cr) | Production (' + effectiveProdCrPerCall + ' cr) | Verdict |',
      '| :--- | ---: | ---: | :---: |',
      '| Monthly Flex Credits | ' + fmtInt(sbxCreditsMo) + ' cr | ' + fmtInt(prodCreditsMo) + ' cr | **' + verdict + '** |',
      '| Estimated Monthly Spend | ' + fmtUsd(sbxUsdMo, 0) + ' | ' + fmtUsd(prodUsdMo, 0) + ' | Exit `' + exitCode + '` |',
      '| Annualized Impact | ' + fmtUsd(sbxUsdMo * 12, 0) + ' | ' + fmtUsd(prodUsdMo * 12, 0) + ' | ' + fmtUsd(combinedAnnualUsd, 0) + '/yr |',
      '',
      '**Detected Rules:** ' + findings.map(function (f) { return '`' + f.code + '`'; }).join(', '),
      '**Recommended Action:** ' + (verdict === 'PASS'
        ? 'All FinOps guardrails verified. Ready to merge.'
        : 'Wrap action with `FinOpsGuardrailService.checkBudget()` and eliminate 10x/loop triggers to save up to ' + fmtUsd(savingsAnnualUsd, 0) + '/yr.')
    ].join('\n') : [
      '### MeterWard FinOps Guard — Reporte CI/CD Credit-Diff Pre-Deploy',
      '| Métrica | Sandbox (16 cr) | Producción (' + effectiveProdCrPerCall + ' cr) | Veredicto |',
      '| :--- | ---: | ---: | :---: |',
      '| Flex Credits Mensuales | ' + fmtInt(sbxCreditsMo) + ' cr | ' + fmtInt(prodCreditsMo) + ' cr | **' + verdict + '** |',
      '| Gasto Mensual Estimado | ' + fmtUsd(sbxUsdMo, 0) + ' | ' + fmtUsd(prodUsdMo, 0) + ' | Salida `' + exitCode + '` |',
      '| Impacto Anualizado | ' + fmtUsd(sbxUsdMo * 12, 0) + ' | ' + fmtUsd(prodUsdMo * 12, 0) + ' | ' + fmtUsd(combinedAnnualUsd, 0) + '/año |',
      '',
      '**Reglas Detectadas:** ' + findings.map(function (f) { return '`' + f.code + '`'; }).join(', '),
      '**Acción Recomendada:** ' + (verdict === 'PASS'
        ? 'Todos los guardrails FinOps verificados. Aprobado para merge.'
        : 'Envuelve la acción con `FinOpsGuardrailService.checkBudget()` y elimina trampas 10x/bucles para ahorrar hasta ' + fmtUsd(savingsAnnualUsd, 0) + '/año.')
    ].join('\n');
    document.getElementById('pr-md-preview').textContent = md;
  }

  /* ==========================================================================
     MODULE 4: CFO CHARGEBACK, CONTRACT OPTIMIZER & INVOICE DISPUTE PACK
     ========================================================================== */
  const DEFAULT_DEPTS = [
    { id: 'sales', nameEn: 'Sales (SDR & Deal Coach)', nameEs: 'Ventas (SDR y Deal Coach)', shortEn: 'Sales', shortEs: 'Ventas', gl: 'CC-4100', color: '#1B96FF', std: 38000, voice: 4500, sbx: 5000, budget: 4800 },
    { id: 'service', nameEn: 'Service (Case & Voice)', nameEs: 'Servicio (Casos y Voz)', shortEn: 'Service', shortEs: 'Servicio', gl: 'CC-4200', color: '#10B981', std: 46000, voice: 14000, sbx: 6500, budget: 6400 },
    { id: 'marketing', nameEn: 'Marketing (Campaign AI)', nameEs: 'Marketing (IA de Campañas)', shortEn: 'Marketing', shortEs: 'Marketing', gl: 'CC-4300', color: '#F59E0B', std: 19000, voice: 800, sbx: 4000, budget: 2500 },
    { id: 'revops', nameEn: 'RevOps (Pipeline & Routing)', nameEs: 'RevOps (Pipeline y Enrutamiento)', shortEn: 'RevOps', shortEs: 'RevOps', gl: 'CC-4400', color: '#8B5CF6', std: 24000, voice: 1200, sbx: 8500, budget: 2900 },
    { id: 'data360', nameEn: 'Data 360 / IT Platform', nameEs: 'Data 360 / Plataforma TI', shortEn: 'Data 360', shortEs: 'Data 360', gl: 'CC-4500', color: '#F43F5E', std: 31000, voice: 0, sbx: 14000, budget: 3600 }
  ];

  const DEFAULT_ANOMALIES = [
    {
      id: 'mar26', periodEn: 'Mar 2026', periodEs: 'Mar 2026', selected: false,
      catEs: 'Consumo Normal Conciliado (Order Form OK)',
      catEn: 'Normal Reconciled Usage (Matches Order Form)',
      verifiedCr: 3420000, billedCr: 3425000, sev: 'ok',
      evidenceEn: 'TenantEnrichedUsageEvent__dll delta <0.15% (rounding tolerance).',
      evidenceEs: 'Delta en TenantEnrichedUsageEvent__dll <0.15% (tolerancia de redondeo).'
    },
    {
      id: 'apr26', periodEn: 'Apr 2026', periodEs: 'Abr 2026', selected: false,
      catEs: 'Variación Menor de Propagación de Tags (24h)',
      catEn: 'Minor Tag Propagation Lag Variance (24h)',
      verifiedCr: 3610000, billedCr: 3630000, sev: 'low',
      evidenceEn: 'Custom Consumption Tag retroactive delay (within 0.55% SLA).',
      evidenceEs: 'Retraso retroactivo de etiqueta de consumo (dentro de SLA 0.55%).'
    },
    {
      id: 'may26', periodEn: 'May 2026', periodEs: 'May 2026', selected: true,
      catEs: 'Regresión Doble Cobro CXI / Data 360 Metering',
      catEn: 'CXI / Data 360 Double-Metering Billing Regression',
      verifiedCr: 3890000, billedCr: 4310000, sev: 'critical',
      evidenceEn: 'Duplicate UsageEvent batch IDs in TenantEnrichedUsageEvent__dll (+420,000 cr billed twice).',
      evidenceEs: 'IDs de lote UsageEvent duplicados en TenantEnrichedUsageEvent__dll (+420,000 cr cobrados dos veces).'
    },
    {
      id: 'jun26', periodEn: 'Jun 2026', periodEs: 'Jun 2026', selected: true,
      catEs: 'Cascada Trampa 10x Flow Sin Desglose en Factura',
      catEn: 'Unitemized 10x Flow Trigger Escalation Charge',
      verifiedCr: 4050000, billedCr: 4730000, sev: 'critical',
      evidenceEn: 'Record-triggered Flow billed at 20 cr vs contracted 2 cr prompt rate (+680,000 cr variance).',
      evidenceEs: 'Flow disparado por registro cobrado a 20 cr vs tarifa contratada de 2 cr (+680,000 cr de desviación).'
    },
    {
      id: 'jul26', periodEn: 'Jul 2026', periodEs: 'Jul 2026', selected: true,
      catEs: 'Sandbox QA Facturado a Tarifa Prod (20 cr vs 16 cr)',
      catEn: 'Sandbox QA Billed at Prod Rate (20 cr vs 16 cr)',
      verifiedCr: 4120000, billedCr: 4310000, sev: 'warn',
      evidenceEn: 'Sandbox org IDs billed at 20 cr instead of contracted 16 cr Sandbox discount (+190,000 cr).',
      evidenceEs: 'IDs de org Sandbox facturados a 20 cr en lugar del descuento contratado de 16 cr (+190,000 cr).'
    }
  ];

  let cfoDepts = DEFAULT_DEPTS.map(function (d) { return Object.assign({}, d); });
  let cfoAnomalies = DEFAULT_ANOMALIES.map(function (a) { return Object.assign({}, a); });

  function deptName(d) { return state.lang === 'en' ? d.nameEn : d.nameEs; }
  function deptShort(d) { return state.lang === 'en' ? d.shortEn : d.shortEs; }
  function anomPeriod(a) { return state.lang === 'en' ? a.periodEn : a.periodEs; }
  function anomEvidence(a) { return state.lang === 'en' ? a.evidenceEn : a.evidenceEs; }

  function computeDeptMetrics(d) {
    const stdCr = d.std * RATE.CREDITS_STANDARD;
    const voiceCr = d.voice * RATE.CREDITS_VOICE;
    const sbxCr = d.sbx * RATE.CREDITS_SANDBOX;
    const totalCr = stdCr + voiceCr + sbxCr;
    const monthlyUsd = totalCr * RATE.USD_PER_CREDIT;
    const varianceUsd = monthlyUsd - d.budget;
    return { stdCr: stdCr, voiceCr: voiceCr, sbxCr: sbxCr, totalCr: totalCr, monthlyUsd: monthlyUsd, varianceUsd: varianceUsd };
  }

  function renderCfoTable() {
    const tbody = document.getElementById('cfo-dept-tbody');
    if (!tbody) return;
    const isEn = state.lang === 'en';
    tbody.innerHTML = cfoDepts.map(function (d, idx) {
      const m = computeDeptMetrics(d);
      const isOver = m.varianceUsd > 0;
      const varCls = isOver ? 'badge-danger' : 'badge-success';
      const varPrefix = isOver ? '+' : '-';
      const dLabel = deptName(d);
      return '<tr>' +
        '<td><span style="display:inline-flex;align-items:center;gap:8px;"><i style="width:10px;height:10px;border-radius:3px;background:' + d.color + ';display:inline-block;flex-shrink:0;"></i><strong>' + escapeHtml(dLabel) + '</strong></span></td>' +
        '<td class="mono text-muted">' + escapeHtml(d.gl) + '</td>' +
        '<td><input type="number" min="0" step="1000" class="table-input" data-dept="' + idx + '" data-field="std" value="' + d.std + '" aria-label="' + escapeHtml((isEn ? 'Standard actions ' : 'Acciones estándar ') + dLabel) + '"></td>' +
        '<td><input type="number" min="0" step="500" class="table-input" data-dept="' + idx + '" data-field="voice" value="' + d.voice + '" aria-label="' + escapeHtml((isEn ? 'Voice actions ' : 'Acciones voz ') + dLabel) + '"></td>' +
        '<td><input type="number" min="0" step="500" class="table-input" data-dept="' + idx + '" data-field="sbx" value="' + d.sbx + '" aria-label="' + escapeHtml((isEn ? 'Sandbox actions ' : 'Acciones Sandbox ') + dLabel) + '"></td>' +
        '<td><input type="number" min="0" step="100" class="table-input" data-dept="' + idx + '" data-field="budget" value="' + d.budget + '" aria-label="' + escapeHtml((isEn ? 'Budget ' : 'Presupuesto ') + dLabel) + '"></td>' +
        '<td class="num mono">' + fmtInt(m.totalCr) + '</td>' +
        '<td class="num mono"><strong>' + fmtUsd(m.monthlyUsd, 0) + '</strong></td>' +
        '<td class="num"><span class="badge ' + varCls + ' mono">' + varPrefix + fmtUsd(Math.abs(m.varianceUsd), 0) + '</span></td>' +
        '</tr>';
    }).join('');

    updateCfoTotalsAndOptimizer();
  }

  function updateCfoTotalsAndOptimizer() {
    const isEn = state.lang === 'en';
    let totalCr = 0;
    let totalMoUsd = 0;
    let overCount = 0;
    const computed = cfoDepts.map(function (d) {
      const m = computeDeptMetrics(d);
      totalCr += m.totalCr;
      totalMoUsd += m.monthlyUsd;
      if (m.varianceUsd > 0) overCount += 1;
      return { dept: d, m: m };
    });

    const totalAnnualUsd = totalMoUsd * 12;

    document.getElementById('cfo-tot-credits').textContent = fmtInt(totalCr) + ' cr';
    document.getElementById('cfo-tot-monthly').textContent = fmtUsd(totalMoUsd, 0);
    document.getElementById('cfo-tot-annual').textContent = fmtUsd(totalAnnualUsd, 0);
    document.getElementById('cfo-over-count').textContent = overCount + ' / ' + cfoDepts.length;

    // Stacked Allocation Bar
    const barEl = document.getElementById('cfo-alloc-bar');
    const legEl = document.getElementById('cfo-alloc-legend');
    barEl.innerHTML = computed.map(function (item) {
      const pct = totalMoUsd > 0 ? (item.m.monthlyUsd / totalMoUsd) * 100 : 20;
      return '<div class="alloc-seg" style="width:' + pct.toFixed(2) + '%;background:' + item.dept.color + ';" title="' + escapeHtml(deptName(item.dept)) + ': ' + pct.toFixed(1) + '%"></div>';
    }).join('');

    legEl.innerHTML = computed.map(function (item) {
      const pct = totalMoUsd > 0 ? ((item.m.monthlyUsd / totalMoUsd) * 100).toFixed(1) : '0.0';
      return '<span class="legend-item"><i class="swatch" style="background:' + item.dept.color + ';height:9px;width:9px;border-radius:3px;"></i>' +
        escapeHtml(deptShort(item.dept)) + ' <strong class="mono">' + pct + '%</strong></span>';
    }).join('');

    // Contract Optimizer (4 Commercial Models)
    const seats = Number(document.getElementById('opt-seats').value);
    const discountPct = Number(document.getElementById('opt-discount').value);
    const seatRate = Number(document.getElementById('opt-seat-rate').value);
    const aelaFloor = Number(document.getElementById('opt-aela-floor').value);

    document.getElementById('opt-seats-val').textContent = String(seats);
    document.getElementById('opt-discount-val').textContent = discountPct + '%';

    const discountedFlexAnnual = totalAnnualUsd * (1 - discountPct / 100);
    const mwLicense = totalAnnualUsd > 180000 ? RATE.METERWARD_PRO_ANNUAL_USD : RATE.METERWARD_STARTER_ANNUAL_USD;
    const flexWithMwAnnual = discountedFlexAnnual * 0.82 + mwLicense;
    const profileAnnual = seats * seatRate * 12;
    const aelaAnnual = Math.max(aelaFloor, discountedFlexAnnual * 0.90);
    const mulesoftAnnual = discountedFlexAnnual + (RATE.MULESOFT_MONTHLY_USD * 12) + 12000;

    const models = [
      {
        id: 'flex_mw',
        title: 'Flex Credits + MeterWard Guard',
        badge: isEn ? 'PROTECTED & AUDITED' : 'PROTEGIDO Y AUDITADO',
        cost: flexWithMwAnnual,
        note: isEn
          ? 'Includes ' + discountPct + '% Order Form discount, -18% leak elimination & MeterWard 2GP (' + fmtUsd(mwLicense, 0) + '/yr). Hard spend caps included.'
          : 'Incluye ' + discountPct + '% dto. Order Form, -18% fugas eliminadas y MeterWard 2GP (' + fmtUsd(mwLicense, 0) + '/año). Topes duros incluidos.',
        warn: false
      },
      {
        id: 'profile',
        title: 'Profile / Seat Pricing',
        badge: isEn ? (seats + ' users × USD ' + seatRate + '/m') : (seats + ' usr × USD ' + seatRate + '/mes'),
        cost: profileAnnual,
        note: isEn
          ? 'Flat per-user license predictable for heavy uniform usage, but expensive when seats sit underutilized (shelfware).'
          : 'Tarifa fija por asiento predecible con uso intenso uniforme, pero costosa si hay asientos subutilizados.',
        warn: false
      },
      {
        id: 'aela',
        title: 'AELA (Enterprise Unlimited)',
        badge: isEn ? 'HIGH FLOOR COMMIT' : 'PISO ALTO ANUAL',
        cost: aelaAnnual,
        note: isEn
          ? 'Requires USD ' + fmtInt(aelaFloor) + '/yr floor + multi-year lock-in. Still requires renewal true-up auditing.'
          : 'Exige compromiso mínimo de USD ' + fmtInt(aelaFloor) + '/año + amarre multianual. Aún exige auditoría de true-up.',
        warn: aelaAnnual > flexWithMwAnnual * 1.25
      },
      {
        id: 'mulesoft',
        title: 'Flex + MuleSoft Agent Fabric',
        badge: isEn ? 'USD 2,000+/m BASE' : 'BASE USD 2,000+/mes',
        cost: mulesoftAnnual,
        note: isEn
          ? 'Adds USD 24,000+/yr + setup overhead and ONLY gates external LLM traffic — does NOT cap native Salesforce Flex Credits.'
          : 'Suma USD 24,000+/año + despliegue y SOLO cubre tráfico LLM externo — NO frena Flex Credits nativos de Salesforce.',
        warn: true
      }
    ];

    const maxCost = Math.max.apply(null, models.map(function (x) { return x.cost; })) || 1;
    let bestModel = models[0];
    models.forEach(function (x) { if (x.cost < bestModel.cost) bestModel = x; });

    const gridEl = document.getElementById('cfo-contract-grid');
    gridEl.innerHTML = models.map(function (m) {
      const isOptimal = m.id === bestModel.id;
      const cls = isOptimal ? 'contract-card optimal' : (m.warn ? 'contract-card warning' : 'contract-card');
      const pct = Math.max(10, Math.round((m.cost / maxCost) * 100));
      const topPill = isOptimal
        ? '<span class="badge badge-success mono">' + (isEn ? 'OPTIMAL MODEL' : 'MODELO ÓPTIMO') + '</span>'
        : '<span class="badge badge-neutral mono">' + escapeHtml(m.badge) + '</span>';

      return '<div class="' + cls + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">' +
        '<strong>' + escapeHtml(m.title) + '</strong>' + topPill +
        '</div>' +
        '<div class="contract-price mono">' + fmtUsd(m.cost, 0) + '<span style="font-size:12px;font-weight:500;color:var(--text-muted);">' + (isEn ? ' /yr' : ' /año') + '</span></div>' +
        '<div class="contract-bar-wrap"><div class="contract-bar-fill" style="width:' + pct + '%;"></div></div>' +
        '<p class="contract-note">' + escapeHtml(m.note) + '</p>' +
        '</div>';
    }).join('');

    const savingsVsMule = Math.max(0, mulesoftAnnual - flexWithMwAnnual);
    const savingsVsWorst = Math.max(0, maxCost - bestModel.cost);
    const bannerEl = document.getElementById('cfo-opt-banner');
    bannerEl.innerHTML = isEn
      ? '<strong>CFO Recommendation:</strong> <strong>' + escapeHtml(bestModel.title) + '</strong> is optimal at <strong>' + fmtUsd(bestModel.cost, 0) + '/yr</strong> — saving up to <strong>' + fmtUsd(savingsVsWorst, 0) + '/yr</strong> vs highest option and <strong>' + fmtUsd(savingsVsMule, 0) + '/yr</strong> vs Flex + MuleSoft Agent Fabric.'
      : '<strong>Recomendación CFO:</strong> <strong>' + escapeHtml(bestModel.title) + '</strong> es la opción óptima con <strong>' + fmtUsd(bestModel.cost, 0) + '/año</strong> — ahorrando hasta <strong>' + fmtUsd(savingsVsWorst, 0) + '/año</strong> frente a la alternativa más costosa y <strong>' + fmtUsd(savingsVsMule, 0) + '/año</strong> frente a Flex + MuleSoft Agent Fabric.';
  }

  function renderAnomalies() {
    const tbody = document.getElementById('cfo-anomaly-tbody');
    if (!tbody) return;
    const isEn = state.lang === 'en';

    let claimCredits = 0;
    tbody.innerHTML = cfoAnomalies.map(function (a, idx) {
      const deltaCr = Math.max(0, a.billedCr - a.verifiedCr);
      const deltaUsd = deltaCr * RATE.USD_PER_CREDIT;
      if (a.selected) claimCredits += deltaCr;

      const sevBadge = a.sev === 'critical'
        ? '<span class="badge badge-danger">' + (isEn ? 'CRITICAL' : 'CRÍTICO') + '</span>'
        : (a.sev === 'warn' ? '<span class="badge badge-amber">' + (isEn ? 'RATE MISMATCH' : 'ERROR TARIFA') + '</span>'
          : (a.sev === 'low' ? '<span class="badge badge-neutral">' + (isEn ? 'LOW' : 'BAJO') + '</span>' : '<span class="badge badge-success">OK</span>'));

      const perLabel = anomPeriod(a);
      return '<tr>' +
        '<td><input type="checkbox" data-anom="' + idx + '"' + (a.selected ? ' checked' : '') + ' aria-label="' + escapeHtml((isEn ? 'Select ' : 'Seleccionar ') + perLabel) + '"></td>' +
        '<td class="mono"><strong>' + escapeHtml(perLabel) + '</strong></td>' +
        '<td><div><strong>' + escapeHtml(isEn ? a.catEn : a.catEs) + '</strong></div><small class="text-muted">' + escapeHtml(anomEvidence(a)) + '</small></td>' +
        '<td class="num mono">' + fmtInt(a.verifiedCr) + '</td>' +
        '<td class="num mono">' + fmtInt(a.billedCr) + '</td>' +
        '<td class="num mono ' + (deltaUsd >= 500 ? 'text-danger' : 'text-muted') + '"><strong>' + fmtUsd(deltaUsd, 0) + '</strong></td>' +
        '<td>' + sevBadge + '</td>' +
        '</tr>';
    }).join('');

    const claimUsd = claimCredits * RATE.USD_PER_CREDIT;
    document.getElementById('cfo-dispute-total').textContent = fmtUsd(claimUsd, 0);
    document.getElementById('cfo-dispute-credits').textContent = '(' + fmtInt(claimCredits) + ' cr)';

    renderAnomalySvgChart();
  }

  function renderAnomalySvgChart() {
    const host = document.getElementById('cfo-anomaly-svg');
    if (!host) return;
    const isLight = state.theme === 'light';
    const isEn = state.lang === 'en';
    const cSafe = isLight ? '#1E6B3A' : '#34D399';
    const cDanger = isLight ? '#BA0517' : '#FB7185';
    const cBrand = isLight ? '#0166B8' : '#38A5FF';

    const W = 420;
    const H = 225;
    const pad = { top: 22, right: 16, bottom: 34, left: 52 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const maxCr = cfoAnomalies.reduce(function (m, a) { return Math.max(m, a.billedCr, a.verifiedCr); }, 1000000) * 1.12;
    const groupW = plotW / cfoAnomalies.length;
    const barW = Math.min(22, groupW * 0.30);

    let grid = '';
    for (let i = 0; i <= 3; i++) {
      const val = (maxCr / 3) * i;
      const y = pad.top + plotH - (val / maxCr) * plotH;
      grid += '<line x1="' + pad.left + '" y1="' + y.toFixed(1) + '" x2="' + (W - pad.right) + '" y2="' + y.toFixed(1) + '" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 3"/>';
      grid += '<text x="' + (pad.left - 6) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="9.5" font-family="ui-monospace,monospace" fill="currentColor" fill-opacity="0.72">' + (val / 1000000).toFixed(1) + 'M</text>';
    }

    let bars = '';
    cfoAnomalies.forEach(function (a, i) {
      const cx = pad.left + i * groupW + groupW / 2;
      const hVer = (a.verifiedCr / maxCr) * plotH;
      const hBil = (a.billedCr / maxCr) * plotH;
      const yVer = pad.top + plotH - hVer;
      const yBil = pad.top + plotH - hBil;
      const isAnom = (a.billedCr - a.verifiedCr) > 100000;

      bars += '<rect x="' + (cx - barW - 2).toFixed(1) + '" y="' + yVer.toFixed(1) + '" width="' + barW + '" height="' + hVer.toFixed(1) + '" rx="3" fill="' + cSafe + '" fill-opacity="0.88"/>';
      bars += '<rect x="' + (cx + 2).toFixed(1) + '" y="' + yBil.toFixed(1) + '" width="' + barW + '" height="' + hBil.toFixed(1) + '" rx="3" fill="' + (isAnom ? cDanger : cBrand) + '" fill-opacity="0.90"/>';
      bars += '<text x="' + cx.toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10" font-family="ui-monospace,monospace" fill="currentColor" fill-opacity="0.78">' + escapeHtml(anomPeriod(a).split(' ')[0]) + '</text>';
      if (isAnom) {
        bars += '<text x="' + (cx + 2 + barW / 2).toFixed(1) + '" y="' + (yBil - 5).toFixed(1) + '" text-anchor="middle" font-size="9" font-weight="700" fill="' + cDanger + '">+' + Math.round((a.billedCr - a.verifiedCr) / 1000) + 'k</text>';
      }
    });

    const legend =
      '<rect x="' + pad.left + '" y="4" width="10" height="8" rx="2" fill="' + cSafe + '"/>' +
      '<text x="' + (pad.left + 14) + '" y="11" font-size="9.5" fill="currentColor" fill-opacity="0.82">' + (isEn ? 'Verified Telemetry' : 'Telemetría Verificada') + '</text>' +
      '<rect x="' + (pad.left + 128) + '" y="4" width="10" height="8" rx="2" fill="' + cDanger + '"/>' +
      '<text x="' + (pad.left + 142) + '" y="11" font-size="9.5" fill="currentColor" fill-opacity="0.82">' + (isEn ? 'Invoice Overcharge' : 'Sobrecargo Factura') + '</text>';

    host.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + escapeHtml(isEn ? 'Invoice anomaly comparison chart' : 'Gráfica comparativa de anomalías de factura') + '">' + legend + grid + bars + '</svg>';
  }

  function exportChargebackCsv() {
    const header = [
      'Cost_Center_GL', 'Department_BU', 'Std_Actions_20cr', 'Voice_Actions_30cr', 'Sandbox_Actions_16cr',
      'Total_Flex_Credits', 'Unit_Rate_USD', 'Monthly_Cost_USD', 'Annual_RunRate_USD', 'Monthly_Budget_USD',
      'Budget_Variance_USD', 'FOCUS_Provider', 'FOCUS_Meter_Category'
    ];
    const rows = [header.map(csvCell).join(',')];
    cfoDepts.forEach(function (d) {
      const m = computeDeptMetrics(d);
      rows.push([
        d.gl, deptName(d), d.std, d.voice, d.sbx, m.totalCr,
        RATE.USD_PER_CREDIT.toFixed(3), m.monthlyUsd.toFixed(2), (m.monthlyUsd * 12).toFixed(2),
        d.budget.toFixed(2), m.varianceUsd.toFixed(2), 'Salesforce', 'Agentforce_and_Data360_Flex_Credits'
      ].map(csvCell).join(','));
    });
    const csv = '\uFEFF' + rows.join('\r\n');
    downloadBlob('MeterWard-cfo-chargeback-focus-2026.csv', csv, 'text/csv;charset=utf-8;');
    showToast(state.lang === 'en' ? 'Accounting CSV downloaded (NetSuite/SAP/FOCUS ready).' : 'CSV contable descargado (listo para NetSuite/SAP/FOCUS).');
  }

  function exportDisputeCsv() {
    const selected = cfoAnomalies.filter(function (a) { return a.selected; });
    const header = [
      'Billing_Period', 'Forensic_Category', 'Verified_Telemetry_Credits', 'Salesforce_Billed_Credits',
      'Disputed_Delta_Credits', 'Contract_Rate_USD', 'Claimable_Credit_Memo_USD', 'Evidence_Source'
    ];
    const rows = [header.map(csvCell).join(',')];
    selected.forEach(function (a) {
      const delta = Math.max(0, a.billedCr - a.verifiedCr);
      rows.push([
        anomPeriod(a), state.lang === 'en' ? a.catEn : a.catEs, a.verifiedCr, a.billedCr,
        delta, RATE.USD_PER_CREDIT.toFixed(3), (delta * RATE.USD_PER_CREDIT).toFixed(2), anomEvidence(a)
      ].map(csvCell).join(','));
    });
    const csv = '\uFEFF' + rows.join('\r\n');
    downloadBlob('MeterWard-invoice-dispute-evidence-2026.csv', csv, 'text/csv;charset=utf-8;');
    showToast(state.lang === 'en' ? 'Dispute Evidence CSV downloaded.' : 'CSV de Evidencia Forense descargado.');
  }

  function renderForensicDisputeHtml() {
    const isEn = state.lang === 'en';
    const selected = cfoAnomalies.filter(function (a) { return a.selected; });
    const totalDeltaCr = selected.reduce(function (s, a) { return s + Math.max(0, a.billedCr - a.verifiedCr); }, 0);
    const totalClaimUsd = totalDeltaCr * RATE.USD_PER_CREDIT;
    const totalMoUsd = cfoDepts.reduce(function (s, d) { return s + computeDeptMetrics(d).monthlyUsd; }, 0);
    const today = new Date().toISOString().slice(0, 10);

    const rowsHtml = selected.length > 0
      ? selected.map(function (a) {
        const delta = Math.max(0, a.billedCr - a.verifiedCr);
        return '<tr>' +
          '<td class="mono"><strong>' + escapeHtml(anomPeriod(a)) + '</strong></td>' +
          '<td><strong>' + escapeHtml(isEn ? a.catEn : a.catEs) + '</strong><br><small>' + escapeHtml(anomEvidence(a)) + '</small></td>' +
          '<td class="mono">' + fmtInt(a.verifiedCr) + '</td>' +
          '<td class="mono">' + fmtInt(a.billedCr) + '</td>' +
          '<td class="mono"><strong>' + fmtInt(delta) + '</strong></td>' +
          '<td class="mono"><strong>' + fmtUsd(delta * RATE.USD_PER_CREDIT, 2) + '</strong></td>' +
          '</tr>';
      }).join('')
      : '<tr><td colspan="6">' + (isEn ? 'No disputed periods selected.' : 'No hay períodos seleccionados.') + '</td></tr>';

    const deptRowsHtml = cfoDepts.map(function (d) {
      const m = computeDeptMetrics(d);
      return '<tr>' +
        '<td class="mono">' + escapeHtml(d.gl) + '</td>' +
        '<td>' + escapeHtml(deptName(d)) + '</td>' +
        '<td class="mono">' + fmtInt(m.totalCr) + '</td>' +
        '<td class="mono">' + fmtUsd(m.monthlyUsd, 2) + '</td>' +
        '<td class="mono">' + fmtUsd(d.budget, 2) + '</td>' +
        '</tr>';
    }).join('');

    return [
      '<div class="paper-header">',
      '  <div>',
      '    <div class="mono" style="font-size:11px;color:#0159A3;font-weight:700;">' + (isEn ? 'METERWARD FINOPS GUARD • INDEPENDENT BILLING RECONCILIATION PACK' : 'METERWARD FINOPS GUARD • PAQUETE INDEPENDIENTE DE CONCILIACIÓN') + '</div>',
      '    <h2 style="margin:4px 0 2px;font-size:20px;">' + (isEn ? 'Salesforce Flex Credits Forensic Invoice Dispute & CFO Chargeback Dossier' : 'Reporte Forense de Disputa de Factura Salesforce Flex Credits y Chargeback CFO') + '</h2>',
      '    <div style="font-size:12px;color:#475569;">' + (isEn ? 'Telemetry Source: Salesforce On-Platform 2GP (TenantEnrichedUsageEvent__dll • Zero-Egress Verified)' : 'Fuente de Telemetría: Salesforce On-Platform 2GP (TenantEnrichedUsageEvent__dll • Zero-Egress Verificado)') + '</div>',
      '  </div>',
      '  <div class="mono paper-header-meta">',
      '    <div><strong>' + (isEn ? 'Date:' : 'Fecha:') + '</strong> ' + today + '</div>',
      '    <div><strong>' + (isEn ? 'Rate Card:' : 'Tarifario:') + '</strong> USD 500 / 100k cr</div>',
      '    <div><strong>' + (isEn ? 'Ref ID:' : 'ID Ref:') + '</strong> MW-DISP-' + today.slice(0, 7) + '</div>',
      '  </div>',
      '</div>',

      '<div class="paper-summary-grid">',
      '  <div class="paper-metric"><span>' + (isEn ? 'Total Claimable Credit Memo' : 'Nota de Crédito Reclamable') + '</span><strong class="mono">' + fmtUsd(totalClaimUsd, 2) + '</strong></div>',
      '  <div class="paper-metric"><span>' + (isEn ? 'Disputed Flex Credits' : 'Flex Credits en Disputa') + '</span><strong class="mono">' + fmtInt(totalDeltaCr) + ' cr</strong></div>',
      '  <div class="paper-metric"><span>' + (isEn ? 'Verified Monthly Org Run-Rate' : 'Run-Rate Mensual Verificado') + '</span><strong class="mono">' + fmtUsd(totalMoUsd, 2) + '</strong></div>',
      '</div>',

      '<h4>1. ' + (isEn ? 'Disputed Invoice Line Items vs Verified On-Platform Telemetry' : 'Líneas Facturadas en Disputa vs Telemetría Verificada On-Platform') + '</h4>',
      '<table><thead><tr><th>' + (isEn ? 'Period' : 'Período') + '</th><th>' + (isEn ? 'Finding &amp; Evidence' : 'Hallazgo y Evidencia') + '</th><th>' + (isEn ? 'Verified (cr)' : 'Verificado (cr)') + '</th><th>' + (isEn ? 'Billed (cr)' : 'Facturado (cr)') + '</th><th>Delta (cr)</th><th>' + (isEn ? 'Claim (USD)' : 'Reclamo (USD)') + '</th></tr></thead><tbody>' + rowsHtml + '</tbody></table>',

      '<h4>2. ' + (isEn ? 'Department Cost-Center Chargeback Allocation (Monthly)' : 'Prorrateo Contable por Centro de Costos (Mensual)') + '</h4>',
      '<table><thead><tr><th>' + (isEn ? 'GL Code' : 'Código GL') + '</th><th>' + (isEn ? 'Department / BU' : 'Departamento / BU') + '</th><th>Flex Credits</th><th>' + (isEn ? 'Actual (USD)' : 'Real (USD)') + '</th><th>' + (isEn ? 'Budget (USD)' : 'Presupuesto (USD)') + '</th></tr></thead><tbody>' + deptRowsHtml + '</tbody></table>',

      '<h4>3. ' + (isEn ? 'Formal Credit Memo Request & Audit Attestation' : 'Solicitud Formal de Nota de Crédito y Certificación de Auditoría') + '</h4>',
      '<p style="font-size:12px;line-height:1.6;color:#334155;">' + (isEn
        ? 'Per the active Salesforce Order Form and published 2026 Flex Credits Rate Card (USD 0.005/credit; 16 credits per Sandbox action; 20 credits per standard Agentforce action), the customer formally requests billing reconciliation and a credit memo totaling <strong>' + fmtUsd(totalClaimUsd, 2) + '</strong> (' + fmtInt(totalDeltaCr) + ' Flex Credits). All reconciliation queries executed natively within the customer Salesforce org via MeterWard FinOps Guard 2GP with zero external data egress.'
        : 'Conforme al Order Form vigente de Salesforce y el Tarifario 2026 publicado (USD 0.005/crédito; 16 créditos por acción Sandbox; 20 créditos por acción estándar Agentforce), el cliente solicita formalmente la conciliación de facturación y una nota de crédito por un total de <strong>' + fmtUsd(totalClaimUsd, 2) + '</strong> (' + fmtInt(totalDeltaCr) + ' Flex Credits). Todas las consultas de auditoría se ejecutaron nativamente dentro de la org Salesforce del cliente mediante MeterWard FinOps Guard 2GP con cero egreso de datos.') + '</p>'
    ].join('');
  }

  function openForensicDisputeModal() {
    state.activeReportMode = 'dispute';
    document.getElementById('modal-dispute-badge').textContent = t('disputeBadge');
    document.getElementById('modal-dispute-title').textContent = t('disputeModalTitle');
    document.getElementById('dispute-btn-csv-modal').classList.remove('hidden');
    document.getElementById('dispute-report-content').innerHTML = renderForensicDisputeHtml();
    openModal('modal-dispute');
  }

  /* ==========================================================================
     MODULE 5: CFO ROI & PAYBACK CALCULATOR + COMPETITIVE MATRIX + GUIDED TOUR
     ========================================================================== */
  const COMP_ROWS = [
    {
      capEn: 'Real-Time Hard Spend Cap / Circuit-Breaker',
      capEs: 'Tope Duro de Gasto / Circuit-Breaker en Vivo',
      mwEn: 'YES (<50ms inline + ~1-3s bot stop)', mwEs: 'SÍ (<50ms en línea + ~1-3s parada de bot)',
      dwEn: 'NO (Alerts only, bills overages in arrears)', dwEs: 'NO (Solo alertas, factura overages en mora)',
      msEn: 'External LLM only (not native Flex Credits)', msEs: 'Solo LLM externo (no Flex Credits nativos)',
      diyEn: 'Fragile (row locks + mixed DML failures)', diyEs: 'Frágil (bloqueos + errores Mixed DML)'
    },
    {
      capEn: 'Prebuilt Drag-and-Drop Subflow (MeterWard_Budget_Check_Subflow)',
      capEs: 'Subflow Arrastrar y Soltar (MeterWard_Budget_Check_Subflow)',
      mwEn: 'YES (Zero Apex code, drag-and-drop in Flow Builder)', mwEs: 'SÍ (Cero código Apex, arrastrar y soltar en Flow Builder)',
      dwEn: 'NO', dwEs: 'NO',
      msEn: 'NO (External API proxy required)', msEs: 'NO (Requiere proxy API externo)',
      diyEn: 'Must hand-code & maintain per Flow', diyEs: 'Requiere programar y mantener cada Flow'
    },
    {
      capEn: 'Zero-Touch 15-Min Watchdog (FinOpsAnomalyWatchdogScheduler)',
      capEs: 'Watchdog Zero-Touch 15 Min (FinOpsAnomalyWatchdogScheduler)',
      mwEn: 'YES (Catches unwrapped agents every 15m -> auto-trip or alert)', mwEs: 'SÍ (Detecta agentes sin wrapper c/15m -> corte o alerta)',
      dwEn: 'NO (2h–24h lag, passive only)', dwEs: 'NO (Retraso 2h–24h, solo pasivo)',
      msEn: 'NO (Blind to native unwrapped Flows)', msEs: 'NO (Ciego a Flows nativos sin wrapper)',
      diyEn: 'Manual scheduled Apex + governor risk', diyEs: 'Apex programado manual + riesgo de límites'
    },
    {
      capEn: 'Native Bell & Email Alerts (Messaging.CustomNotification)',
      capEs: 'Alertas Nativas Campana y Correo (Messaging.CustomNotification)',
      mwEn: 'YES (Instant Bell + Admin Email, 0 HTTP callouts, BYO-DAST exempt)', mwEs: 'SÍ (Campana + Correo Admin al instante, 0 callouts HTTP, exento BYO-DAST)',
      dwEn: 'Delayed passive email only (2h–24h)', dwEs: 'Solo correo pasivo diferido (2h–24h)',
      msEn: 'External webhooks / Slack (InfoSec review)', msEs: 'Webhooks externos / Slack (revisión InfoSec)',
      diyEn: 'Email limits & silent failure risk', diyEs: 'Límites de correo y fallos silenciosos'
    },
    {
      capEn: 'Automatic Post-Install Setup (FinOpsPostInstallHandler)',
      capEs: 'Configuración Automática Post-Instalación (FinOpsPostInstallHandler)',
      mwEn: 'YES (3-min auto-seed in safe Observe-Only mode)', mwEs: 'SÍ (Auto-configuración en 3 min en modo seguro Observe-Only)',
      dwEn: 'N/A (Passive only)', dwEs: 'N/A (Solo pasivo)',
      msEn: '6–12 weeks + certified MuleSoft architects', msEs: '6–12 semanas + arquitectos MuleSoft certificados',
      diyEn: '4–8 weeks engineering + release breakage', diyEs: '4–8 semanas de ingeniería + fallos por actualización'
    },
    {
      capEn: 'Sandbox Credit Visibility (16 cr/action)',
      capEs: 'Visibilidad de Créditos en Sandbox (16 cr/acción)',
      mwEn: 'YES (Zero-SOQL DomainParser + CI/CD estimator)', mwEs: 'SÍ (DomainParser 0-SOQL + estimador CI/CD)',
      dwEn: 'NO (100% blind in Sandboxes)', dwEs: 'NO (100% ciego en Sandboxes)',
      msEn: 'NO', msEs: 'NO',
      diyEn: 'Manual spreadsheets only', diyEs: 'Solo hojas de cálculo manuales'
    },
    {
      capEn: 'Extra Flex Credits Burned by Guardrail',
      capEs: 'Flex Credits Extra Consumidos por el Guardrail',
      mwEn: '0 Flex Credits (USD 0.00 tax)', mwEs: '0 Flex Credits (impuesto USD 0.00)',
      dwEn: '0 (View-only)', dwEs: '0 (Solo lectura)',
      msEn: 'Anypoint + Gateway metering overhead', msEs: 'Sobrecosto Anypoint + Gateway',
      diyEn: '20 cr/check if built as Agent Action!', diyEs: '20 cr/chequeo si se arma como Agent Action'
    },
    {
      capEn: 'Pre-Deploy CI/CD Credit-Diff Gate (PR Blocker)',
      capEs: 'Gate CI/CD Pre-Deploy Credit-Diff (Bloqueo PR)',
      mwEn: 'YES (GitHub / Cloud Build / GitLab / Gearset)', mwEs: 'SÍ (GitHub / Cloud Build / GitLab / Gearset)',
      dwEn: 'NO', dwEs: 'NO',
      msEn: 'NO', msEs: 'NO',
      diyEn: 'NO', diyEs: 'NO'
    },
    {
      capEn: 'Zero-Egress / Zero SOC 2 Vendor Blocker',
      capEs: 'Zero-Egress / Sin Bloqueo InfoSec SOC 2',
      mwEn: 'YES (100% Native 2GP, 0 callouts, BYO-DAST exempt)', mwEs: 'SÍ (100% Nativo 2GP, 0 callouts, exento BYO-DAST)',
      dwEn: 'YES (Native)', dwEs: 'SÍ (Nativo)',
      msEn: 'External Anypoint control plane', msEs: 'Plano de control externo Anypoint',
      diyEn: 'Internal maintenance liability', diyEs: 'Carga interna de mantenimiento'
    },
    {
      capEn: 'CFO ERP Chargeback CSV (NetSuite / SAP / FOCUS)',
      capEs: 'CSV Contable CFO (NetSuite / SAP / FOCUS)',
      mwEn: 'YES (1-click OWASP-safe + contract optimizer)', mwEs: 'SÍ (1 clic seguro OWASP + optimizador)',
      dwEn: 'NO (No cost-center GL allocation)', dwEs: 'NO (Sin prorrateo por centro de costos)',
      msEn: 'NO', msEs: 'NO',
      diyEn: 'Manual 8h/month analyst work', diyEs: '8h/mes de trabajo manual de analista'
    },
    {
      capEn: 'Forensic Invoice Dispute Evidence Pack (SHA-256)',
      capEs: 'Paquete Forense de Disputa de Factura (SHA-256)',
      mwEn: 'YES (1-click Markdown + JSON + Printable PDF)', mwEs: 'SÍ (1 clic Markdown + JSON + PDF imprimible)',
      dwEn: 'NO (Vendor cannot audit itself)', dwEs: 'NO (El proveedor no se audita a sí mismo)',
      msEn: 'NO', msEs: 'NO',
      diyEn: 'NO', diyEs: 'NO'
    },
    {
      capEn: 'Salesforce Data Storage Auto-Purge (2 KB/row)',
      capEs: 'Purga Automática Data Storage (2 KB/registro)',
      mwEn: 'YES (Nightly Recycle-Bin-free retention batch)', mwEs: 'SÍ (Batch nocturno con vaciado de Papelera)',
      dwEn: 'N/A', dwEs: 'N/A',
      msEn: 'External log retention fees', msEs: 'Costos externos de retención de logs',
      diyEn: 'Frequently hits Org Storage limits', diyEs: 'Suele llenar límites de Data Storage'
    },
    {
      capEn: 'Annual Commercial Cost',
      capEs: 'Costo Comercial Anual',
      mwEn: 'USD 5,090 – USD 15,000 / yr', mwEs: 'USD 5,090 – USD 15,000 / año',
      dwEn: 'Included (no protection against USD 30k+ spikes)', dwEs: 'Incluido (sin freno ante picos de USD 30k+)',
      msEn: 'USD 24,000 – USD 120,000+ / yr', msEs: 'USD 24,000 – USD 120,000+ / año',
      diyEn: 'USD 35,000+ / yr in engineer maintenance', diyEs: 'USD 35,000+ / año en horas de ingeniería'
    }
  ];

  function computeRoiModel() {
    const actionsMo = Number(document.getElementById('roi-actions')?.value || 120000);
    const sandboxPct = Number(document.getElementById('roi-sandbox')?.value || 20);
    const voicePct = Number(document.getElementById('roi-voice')?.value || 15);
    const incidentsYr = Number(document.getElementById('roi-incidents')?.value || 1);
    const tierKey = document.getElementById('roi-tier')?.value || 'pro';

    const avgProdCr = (1 - voicePct / 100) * RATE.CREDITS_STANDARD + (voicePct / 100) * RATE.CREDITS_VOICE;
    const prodMoUsd = actionsMo * avgProdCr * RATE.USD_PER_CREDIT;
    const sbxMoUsd = actionsMo * (sandboxPct / 100) * RATE.CREDITS_SANDBOX * RATE.USD_PER_CREDIT;
    const annualSpendUsd = (prodMoUsd + sbxMoUsd) * 12;

    const directAnnualSavingsUsd = Math.round(annualSpendUsd * 0.18);
    const perIncidentUsd = Math.round(Math.max(18000, Math.min(48000, 14000 + prodMoUsd * 1.15)));
    const avoidedRiskUsd = incidentsYr * perIncidentUsd;
    const totalProtectedUsd = directAnnualSavingsUsd + avoidedRiskUsd;

    const isEn = state.lang === 'en';
    const tierMap = {
      starter: { name: isEn ? 'MeterWard Starter (1 Org)' : 'MeterWard Starter (1 Org)', shortName: 'MeterWard Starter', cost: RATE.METERWARD_STARTER_ANNUAL_USD },
      pro: { name: isEn ? 'MeterWard Pro (Full Firewall + CFO Suite)' : 'MeterWard Pro (Firewall + Suite CFO)', shortName: 'MeterWard Pro Suite', cost: RATE.METERWARD_PRO_ANNUAL_USD },
      si: { name: isEn ? 'MeterWard SI Wholesale Pod (5 Orgs)' : 'MeterWard SI Mayorista (5 Orgs)', shortName: 'MeterWard SI (5 Orgs)', cost: 42000 }
    };
    const tier = tierMap[tierKey] || tierMap.pro;
    const roiMultiple = tier.cost > 0 ? totalProtectedUsd / tier.cost : 0;
    const paybackDays = totalProtectedUsd > 0 ? Math.max(1, Math.round((tier.cost / totalProtectedUsd) * 365)) : 365;

    return {
      actionsMo, sandboxPct, voicePct, incidentsYr, tier,
      annualSpendUsd, directAnnualSavingsUsd, avoidedRiskUsd, totalProtectedUsd,
      roiMultiple, paybackDays
    };
  }

  function renderRoiModule() {
    const m = computeRoiModel();
    const elAct = document.getElementById('roi-actions-val');
    if (!elAct) return;
    const isEn = state.lang === 'en';
    elAct.textContent = fmtInt(m.actionsMo) + (isEn ? ' /m' : ' /mes');
    document.getElementById('roi-sandbox-val').textContent = m.sandboxPct + '%';
    document.getElementById('roi-voice-val').textContent = m.voicePct + '%';

    document.getElementById('roi-multiple').textContent = m.roiMultiple.toFixed(1) + 'x';
    document.getElementById('roi-payback').textContent = m.paybackDays + (isEn ? ' days' : ' días');
    document.getElementById('roi-direct-savings').textContent = fmtUsd(m.directAnnualSavingsUsd, 0);
    document.getElementById('roi-total-value').textContent = fmtUsd(m.totalProtectedUsd, 0);

    const verdictEl = document.getElementById('roi-executive-verdict');
    verdictEl.innerHTML = isEn
      ? '<strong>CFO Verdict:</strong> At <strong>' + fmtUsd(m.annualSpendUsd, 0) + '/yr</strong> in projected Flex Credits spend, <strong>' + escapeHtml(m.tier.name) + '</strong> (' + fmtUsd(m.tier.cost, 0) + '/yr) delivers <strong>' + m.roiMultiple.toFixed(1) + 'x ROI</strong> and pays for itself in <strong>' + m.paybackDays + ' days</strong> — with zero MuleSoft spend and zero external data egress.'
      : '<strong>Veredicto CFO:</strong> Con <strong>' + fmtUsd(m.annualSpendUsd, 0) + '/año</strong> en gasto proyectado de Flex Credits, <strong>' + escapeHtml(m.tier.name) + '</strong> (' + fmtUsd(m.tier.cost, 0) + '/año) genera <strong>' + m.roiMultiple.toFixed(1) + 'x ROI</strong> y se paga solo en <strong>' + m.paybackDays + ' días</strong> — sin comprar MuleSoft y con cero egreso de datos.';

    const tbody = document.getElementById('roi-comp-tbody');
    if (tbody) {
      tbody.innerHTML = COMP_ROWS.map(function (r) {
        return '<tr>' +
          '<td><strong>' + escapeHtml(isEn ? r.capEn : r.capEs) + '</strong></td>' +
          '<td class="comp-highlight text-success">' + escapeHtml(isEn ? r.mwEn : r.mwEs) + '</td>' +
          '<td>' + escapeHtml(isEn ? r.dwEn : r.dwEs) + '</td>' +
          '<td>' + escapeHtml(isEn ? r.msEn : r.msEs) + '</td>' +
          '<td>' + escapeHtml(isEn ? r.diyEn : r.diyEs) + '</td>' +
          '</tr>';
      }).join('');
    }
  }

  function renderCfoApprovalMemoHtml() {
    const m = computeRoiModel();
    const today = new Date().toISOString().slice(0, 10);
    const isEn = state.lang === 'en';
    return [
      '<div class="paper-header">',
      '  <div>',
      '    <div class="mono" style="font-size:11px;color:#0159A3;font-weight:700;">' + (isEn ? 'METERWARD FINOPS GUARD • EXECUTIVE CFO &amp; INFOSEC APPROVAL MEMO' : 'METERWARD FINOPS GUARD • MEMO EJECUTIVO DE APROBACIÓN CFO E INFOSEC') + '</div>',
      '    <h2 style="margin:4px 0 2px;font-size:20px;">' + (isEn ? 'Business Case: Independent Agentforce &amp; Data 360 FinOps Firewall' : 'Caso de Negocio: Firewall FinOps Independiente para Agentforce y Data 360') + '</h2>',
      '    <div style="font-size:12px;color:#475569;">' + (isEn ? '100% On-Platform Salesforce 2GP v2.5.0 • Zero-Egress • 0 Extra Flex Credits • 3-Minute Zero-Touch Setup (Prebuilt Subflow + 15m Watchdog)' : '100% Nativo en Salesforce 2GP v2.5.0 • Zero-Egress • 0 Flex Credits Extra • Configuración Zero-Touch en 3 Minutos (Subflow Preconstruido + Watchdog 15m)') + '</div>',
      '  </div>',
      '  <div class="mono paper-header-meta">',
      '    <div><strong>' + (isEn ? 'Date:' : 'Fecha:') + '</strong> ' + today + '</div>',
      '    <div><strong>' + (isEn ? 'Plan:' : 'Plan:') + '</strong> ' + escapeHtml(m.tier.shortName) + '</div>',
      '    <div><strong>' + (isEn ? 'Annual Fee:' : 'Tarifa Anual:') + '</strong> ' + fmtUsd(m.tier.cost, 0) + '</div>',
      '  </div>',
      '</div>',
      '<div class="paper-summary-grid">',
      '  <div class="paper-metric"><span>' + (isEn ? 'Net Annual ROI Multiple' : 'Retorno Neto Anual (ROI)') + '</span><strong class="mono">' + m.roiMultiple.toFixed(1) + 'x ROI</strong></div>',
      '  <div class="paper-metric"><span>' + (isEn ? 'Payback Period' : 'Período de Retorno') + '</span><strong class="mono">' + m.paybackDays + (isEn ? ' days' : ' días') + '</strong></div>',
      '  <div class="paper-metric"><span>' + (isEn ? 'Total Annual Protected Value' : 'Valor Total Protegido / Año') + '</span><strong class="mono">' + fmtUsd(m.totalProtectedUsd, 0) + '</strong></div>',
      '</div>',
      '<h4>1. ' + (isEn ? 'Executive Financial Summary' : 'Resumen Financiero Ejecutivo') + '</h4>',
      '<table><thead><tr><th>' + (isEn ? 'Metric' : 'Métrica') + '</th><th>' + (isEn ? 'Annual Value (USD)' : 'Valor Anual (USD)') + '</th><th>' + (isEn ? 'Basis' : 'Base de Cálculo') + '</th></tr></thead><tbody>',
      '<tr><td>' + (isEn ? 'Projected Salesforce Flex Credits Spend' : 'Gasto Proyectado en Flex Credits de Salesforce') + '</td><td class="mono">' + fmtUsd(m.annualSpendUsd, 0) + '</td><td>' + fmtInt(m.actionsMo) + (isEn ? ' Prod actions/mo + ' : ' acciones Prod/mes + ') + m.sandboxPct + '% Sandbox QA (16 cr)</td></tr>',
      '<tr><td>' + (isEn ? 'Direct Operational Waste Eliminated (-18%)' : 'Desperdicio Operativo Directo Eliminado (-18%)') + '</td><td class="mono"><strong>' + fmtUsd(m.directAnnualSavingsUsd, 0) + '</strong></td><td>' + (isEn ? '10x Flow trap remediation, idle Data 360 schedules &amp; Sandbox visibility' : 'Remediación de trampas Flow 10x, horarios Data 360 ociosos y visibilidad Sandbox') + '</td></tr>',
      '<tr><td>' + (isEn ? 'Avoided Runaway Bill-Shock Risk (' + m.incidentsYr + '/yr)' : 'Riesgo de Bill-Shock Runaway Evitado (' + m.incidentsYr + '/año)') + '</td><td class="mono"><strong>' + fmtUsd(m.avoidedRiskUsd, 0) + '</strong></td><td>' + (isEn ? 'Layer 1 (&lt;50ms) + Layer 2 (~1-3s) hard caps vs passive Digital Wallet' : 'Topes duros Capa 1 (&lt;50ms) + Capa 2 (~1-3s) vs Digital Wallet pasivo') + '</td></tr>',
      '<tr><td>' + (isEn ? 'MeterWard Annual Subscription' : 'Suscripción Anual MeterWard') + '</td><td class="mono">' + fmtUsd(m.tier.cost, 0) + '</td><td>' + escapeHtml(m.tier.name) + (isEn ? ' (vs USD 24,000+/yr MuleSoft floor)' : ' (vs base USD 24,000+/año de MuleSoft)') + '</td></tr>',
      '</tbody></table>',
      '<h4>2. ' + (isEn ? 'InfoSec &amp; Procurement Fast-Track Attestation' : 'Certificación Rápida de InfoSec y Compras') + '</h4>',
      '<p style="font-size:12px;line-height:1.6;color:#334155;">' + (isEn
        ? 'MeterWard v2.5.0 deploys 100% natively inside Salesforce as a 2GP Managed Package with <strong>zero external HTTP callouts</strong>, zero Remote Site Settings, zero Named Credentials, and zero third-party data storage (BYO-DAST exempt). Automatic 3-minute setup via <code>FinOpsPostInstallHandler</code> seeds safe <strong>Observe-Only</strong> budgets, drag-and-drop <code>MeterWard_Budget_Check_Subflow</code>, 15-minute zero-touch <code>FinOpsAnomalyWatchdogScheduler</code>, and native Bell + Admin Email alerts via <code>Messaging.CustomNotification</code>.'
        : 'MeterWard v2.5.0 se despliega 100% nativamente dentro de Salesforce como Paquete Administrado 2GP con <strong>cero callouts HTTP externos</strong>, cero Remote Site Settings, cero Named Credentials y cero almacenamiento de terceros (exento BYO-DAST). La configuración automática en 3 minutos vía <code>FinOpsPostInstallHandler</code> inicializa presupuestos seguros en modo <strong>Observe-Only</strong>, el subflow arrastrar-y-soltar <code>MeterWard_Budget_Check_Subflow</code>, el watchdog zero-touch de 15 minutos <code>FinOpsAnomalyWatchdogScheduler</code> y alertas nativas de Campana + Correo Admin vía <code>Messaging.CustomNotification</code>.') + '</p>'
    ].join('');
  }

  function openCfoApprovalMemo() {
    state.activeReportMode = 'memo';
    document.getElementById('modal-dispute-badge').textContent = t('memoBadge');
    document.getElementById('modal-dispute-title').textContent = t('memoModalTitle');
    document.getElementById('dispute-btn-csv-modal').classList.add('hidden');
    document.getElementById('dispute-report-content').innerHTML = renderCfoApprovalMemoHtml();
    openModal('modal-dispute');
  }

  const TOUR_STEPS = [
    {
      tab: 'sim',
      titleEn: '1. Stop Runaway Bill-Shock in Live Simulation',
      titleEs: '1. Frena el Bill-Shock en Vivo',
      descEn: 'Watch how Salesforce Digital Wallet bills overages in arrears while MeterWard caps spend automatically at 0 extra credits.',
      descEs: 'Observa cómo Digital Wallet factura overages en mora mientras MeterWard frena el gasto automáticamente a 0 créditos extra.',
      action: function () { applySimPreset('cxi', 38); }
    },
    {
      tab: 'lab',
      titleEn: '2. Honest 3-Layer Circuit-Breaker + 15m Zero-Touch Watchdog',
      titleEs: '2. Circuit-Breaker 3 Capas + Watchdog Zero-Touch 15m',
      descEn: 'Injecting a live 85 actions/sec spike: test <50ms Layer 1, ~1.8s Layer 2, 15m Watchdog for unwrapped agents & native Bell/Email alerts.',
      descEs: 'Inyectando pico de 85 acciones/seg: prueba Capa 1 (<50ms), Capa 2 (~1.8s), Watchdog 15m para agentes sin wrapper y alertas nativas Campana/Correo.',
      action: function () { injectLabSpike(); }
    },
    {
      tab: 'cicd',
      titleEn: '3. Block 10x Traps & Blind Sandbox Leaks Inside Pull Requests',
      titleEs: '3. Bloquea Trampas 10x y Fugas de Sandbox en cada Pull Request',
      descEn: 'Digital Wallet does not exist in Sandboxes (16 cr/action). Our zero-egress CLI halts expensive Flows before production.',
      descEs: 'Digital Wallet no existe en Sandboxes (16 cr/acción). Nuestro CLI bloquea Flows costosos antes de producción.',
      action: function () { applyPrPreset('pr418'); }
    },
    {
      tab: 'cfo',
      titleEn: '4. Automated CFO Chargeback & Forensic Invoice Disputes',
      titleEs: '4. Chargeback CFO Automático y Disputa Forense de Facturas',
      descEn: 'Allocate Flex Credits by GL cost center (NetSuite/SAP/FOCUS) and generate SHA-256 invoice dispute packs in 1 click.',
      descEs: 'Prorratea Flex Credits por centro de costos ERP y genera paquetes forenses de disputa de facturas en 1 clic.',
      action: function () { renderCfoTable(); renderAnomalies(); }
    },
    {
      tab: 'roi',
      titleEn: '5. Quantify Your Exact ROI & Export a 1-Page CFO Approval Memo',
      titleEs: '5. Cuantifica tu ROI Exacto y Exporta un Memo CFO de 1 Página',
      descEn: 'Adjust your org volume to verify <30-day payback and benchmark MeterWard against Digital Wallet & MuleSoft.',
      descEs: 'Ajusta el volumen de tu org para validar retorno en <30 días y comparar MeterWard vs Digital Wallet y MuleSoft.',
      action: function () { renderRoiModule(); }
    }
  ];

  let tourIndex = -1;

  function refreshTourBanner() {
    if (tourIndex < 0 || tourIndex >= TOUR_STEPS.length) return;
    const step = TOUR_STEPS[tourIndex];
    const isEn = state.lang === 'en';
    document.getElementById('tour-step-badge').textContent = (isEn ? 'STEP ' : 'PASO ') + (tourIndex + 1) + ' / ' + TOUR_STEPS.length;
    document.getElementById('tour-step-title').textContent = isEn ? step.titleEn : step.titleEs;
    document.getElementById('tour-step-desc').textContent = isEn ? step.descEn : step.descEs;
    document.getElementById('tour-btn-next').textContent = tourIndex === TOUR_STEPS.length - 1 ? t('tourFinish') : t('tourNext');
  }

  function showTourStep(idx) {
    if (idx < 0 || idx >= TOUR_STEPS.length) {
      stopGuidedTour();
      return;
    }
    tourIndex = idx;
    const step = TOUR_STEPS[idx];
    switchTab(step.tab);
    if (typeof step.action === 'function') step.action();
    document.getElementById('guided-tour-bar').classList.remove('hidden');
    refreshTourBanner();
  }

  function stopGuidedTour() {
    tourIndex = -1;
    const bar = document.getElementById('guided-tour-bar');
    if (bar) bar.classList.add('hidden');
  }

  /* ==========================================================================
     MODAL: 60-SECOND OPEN-SOURCE CREDIT LEAK SCANNER
     ========================================================================== */
  let scannerDemoTimers = [];

  function syncScannerCodeSnippets() {
    const cliEl = document.getElementById('scanner-cli-code');
    const apexEl = document.getElementById('scanner-apex-code');
    const isEn = state.lang === 'en';
    if (cliEl) {
      cliEl.textContent = isEn
        ? [
          '# 1. Instant demo mode (no org connection required):',
          'node sf-credit-leak-scanner.mjs --demo',
          '',
          '# 2. Audit your local SFDX repository (100% offline, Zero-Egress):',
          'node sf-credit-leak-scanner.mjs --project-dir ./force-app',
          '',
          '# 3. Read-only scan via official Salesforce CLI (zero DML):',
          'node sf-credit-leak-scanner.mjs --target-org prod-readonly'
        ].join('\n')
        : [
          '# 1. Prueba instantánea en modo demo (sin conectar org):',
          'node sf-credit-leak-scanner.mjs --demo',
          '',
          '# 2. Audita tu repositorio SFDX local (100% offline, Zero-Egress):',
          'node sf-credit-leak-scanner.mjs --project-dir ./force-app',
          '',
          '# 3. Escaneo solo lectura vía Salesforce CLI oficial (cero DML):',
          'node sf-credit-leak-scanner.mjs --target-org prod-readonly'
        ].join('\n');
    }
    if (apexEl) {
      apexEl.textContent = isEn
        ? [
          '// FinOpsLeakInspector.apex — 100% Read-Only (0 DML, 0 Callouts, safe on all orgs)',
          'if (Schema.getGlobalDescribe().containsKey(\'BotVersion\')) {',
          '    List<SObject> activeBots = Database.query(',
          '        \'SELECT Id, Status FROM BotVersion WHERE Status = \\\'Active\\\' WITH USER_MODE LIMIT 200\'',
          '    );',
          '    System.debug(\'ACTIVE_BOTS_UNWRAPPED_CHECK=\' + activeBots.size());',
          '} else {',
          '    System.debug(\'BOTVERSION_NOT_PROVISIONED_IN_ORG\');',
          '}',
          '// Also inspect Record-Triggered Flows & TenantConsumptionAlert via scripts/FinOpsLeakInspector.apex'
        ].join('\n')
        : [
          '// FinOpsLeakInspector.apex — 100% Solo Lectura (0 DML, 0 Callouts, seguro en toda org)',
          'if (Schema.getGlobalDescribe().containsKey(\'BotVersion\')) {',
          '    List<SObject> activeBots = Database.query(',
          '        \'SELECT Id, Status FROM BotVersion WHERE Status = \\\'Active\\\' WITH USER_MODE LIMIT 200\'',
          '    );',
          '    System.debug(\'ACTIVE_BOTS_UNWRAPPED_CHECK=\' + activeBots.size());',
          '} else {',
          '    System.debug(\'BOTVERSION_NOT_PROVISIONED_IN_ORG\');',
          '}',
          '// Inspecciona también Flows y TenantConsumptionAlert vía scripts/FinOpsLeakInspector.apex'
        ].join('\n');
    }
  }

  function runScannerModalDemo() {
    scannerDemoTimers.forEach(function (id) { clearTimeout(id); });
    scannerDemoTimers = [];
    const out = document.getElementById('scanner-demo-output');
    const isEn = state.lang === 'en';
    out.classList.remove('hidden');
    out.textContent = isEn
      ? '[MeterWard 60s Credit Leak Scanner v2.5.0 — MIT Zero-Egress Mode]\n> Running offline metadata & consumption risk audit (--demo)...\n'
      : '[Escáner de Fugas MeterWard 60s v2.5.0 — Modo MIT Zero-Egress]\n> Ejecutando auditoría offline de metadatos y riesgo de consumo (--demo)...\n';

    const lines = isEn ? [
      '> [0.4s] Scanning BotVersion & GenAiPlannerBundle... 4 Active Agents found (3 UNWRAPPED!)',
      '> [0.8s] Checking Flows & Apex Triggers for 10x Trap... 2 CRITICAL triggers (USD 0.01 -> USD 0.10)',
      '> [1.2s] Inspecting TenantConsumptionAlert... DISABLED BY DEFAULT (No threshold notifications)',
      '> [1.5s] Checking Data 360 Streams & Sandbox exposure... 2 idle 15-min streams + unmonitored 16 cr Sandbox QA',
      '------------------------------------------------------------------------',
      'FINOPS RISK SCORE: 84 / 100 (HIGH BILL-SHOCK EXPOSURE)',
      'ESTIMATED UNGUARDED MONTHLY EXPOSURE: USD 6,850 / month (1,370,000 Flex Credits)',
      'v2.5.0 FAST REMEDIATION: Drag MeterWard_Budget_Check_Subflow + enable 15m Zero-Touch Watchdog + Native Bell/Email Alerts',
      'ZERO-EGRESS AUDIT: 0 outbound requests | 0 DML | BYO-DAST exempt | 100% local execution',
      'Report saved: ./credit-leak-audit-report.html (Ready for CFO & InfoSec)'
    ] : [
      '> [0.4s] Escaneando BotVersion y GenAiPlannerBundle... 4 Agentes Activos (¡3 SIN WRAPPER!)',
      '> [0.8s] Revisando Flows y Apex Triggers (Trampa 10x)... 2 triggers CRÍTICOS (USD 0.01 -> USD 0.10)',
      '> [1.2s] Inspeccionando TenantConsumptionAlert... DESACTIVADO POR DEFECTO (sin alertas)',
      '> [1.5s] Revisando Data 360 Streams y Sandbox... 2 streams ociosos c/15m + QA Sandbox 16 cr sin monitoreo',
      '------------------------------------------------------------------------',
      'PUNTAJE DE RIESGO FINOPS: 84 / 100 (ALTA EXPOSICIÓN A BILL-SHOCK)',
      'EXPOSICIÓN MENSUAL ESTIMADA SIN PROTECCIÓN: USD 6,850 / mes (1,370,000 Flex Credits)',
      'REMEDIACIÓN RÁPIDA v2.5.0: Arrastra MeterWard_Budget_Check_Subflow + activa Watchdog 15m + Alertas Nativas Campana/Correo',
      'AUDITORÍA ZERO-EGRESS: 0 solicitudes salientes | 0 DML | exento BYO-DAST | ejecución 100% local',
      'Reporte guardado: ./credit-leak-audit-report.html (Listo para CFO e InfoSec)'
    ];

    lines.forEach(function (line, i) {
      scannerDemoTimers.push(setTimeout(function () {
        out.textContent += line + '\n';
      }, (i + 1) * 190));
    });
  }

  /* ==========================================================================
     THEME, LANGUAGE & TAB ROUTING
     ========================================================================== */
  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'es';
    document.documentElement.lang = state.lang;
    document.getElementById('btn-lang-es').classList.toggle('active', state.lang === 'es');
    document.getElementById('btn-lang-es').setAttribute('aria-pressed', String(state.lang === 'es'));
    document.getElementById('btn-lang-en').classList.toggle('active', state.lang === 'en');
    document.getElementById('btn-lang-en').setAttribute('aria-pressed', String(state.lang === 'en'));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (I18N[state.lang] && I18N[state.lang][key]) {
        el.textContent = I18N[state.lang][key];
      }
    });

    // Update theme toggle accessible label
    applyTheme(state.theme);

    // Re-render dynamic modules cleanly
    syncSimReadouts();
    renderSimUI();
    if (lab.completedData) {
      renderLabCompletedState(lab.completedData, false);
    } else if (lab.timers.length === 0) {
      resetLab();
    }
    if (sfAlertToastState) {
      renderSfAlertToast();
    }
    renderCicdAnalysis();
    renderCfoTable();
    renderAnomalies();
    renderRoiModule();
    syncScannerCodeSnippets();
    refreshTourBanner();

    if (state.activeReportMode === 'dispute') {
      document.getElementById('modal-dispute-badge').textContent = t('disputeBadge');
      document.getElementById('modal-dispute-title').textContent = t('disputeModalTitle');
      document.getElementById('dispute-report-content').innerHTML = renderForensicDisputeHtml();
    } else if (state.activeReportMode === 'memo') {
      document.getElementById('modal-dispute-badge').textContent = t('memoBadge');
      document.getElementById('modal-dispute-title').textContent = t('memoModalTitle');
      document.getElementById('dispute-report-content').innerHTML = renderCfoApprovalMemoHtml();
    }
  }

  function applyTheme(theme) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    const nextLabel = state.theme === 'dark' ? 'Cosmos Light' : 'Cosmos Dark';
    const labelEl = document.getElementById('theme-toggle-label');
    if (labelEl) labelEl.textContent = nextLabel;

    const btn = document.getElementById('btn-theme-toggle');
    if (btn) {
      btn.setAttribute('aria-label', state.lang === 'en' ? 'Switch to ' + nextLabel + ' theme' : 'Cambiar a tema ' + nextLabel);
    }
    const icon = document.getElementById('theme-toggle-icon');
    if (icon) {
      icon.innerHTML = state.theme === 'dark'
        ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }

    // Re-render SVG charts with theme-calibrated WCAG AA colors
    if (sim.series.length > 0) renderSimChart(getSimParams());
    renderAnomalySvgChart();
  }

  function switchTab(tabKey, moveFocus) {
    state.activeTab = tabKey;
    document.querySelectorAll('.tab-btn').forEach(function (btn) {
      const active = btn.dataset.tab === tabKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.setAttribute('tabindex', active ? '0' : '-1');
      if (active) {
        if (moveFocus) btn.focus();
        try { btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' }); } catch (_e) { /* ignore */ }
      }
    });
    document.querySelectorAll('.tab-panel').forEach(function (panel) {
      panel.classList.toggle('active', panel.id === 'panel-' + tabKey);
    });
  }

  function setScannerTab(mode, moveFocus) {
    const isCli = mode === 'cli';
    const cliBtn = document.getElementById('scanner-tab-cli');
    const apexBtn = document.getElementById('scanner-tab-apex');
    cliBtn.classList.toggle('active', isCli);
    cliBtn.setAttribute('aria-selected', String(isCli));
    cliBtn.setAttribute('tabindex', isCli ? '0' : '-1');
    apexBtn.classList.toggle('active', !isCli);
    apexBtn.setAttribute('aria-selected', String(!isCli));
    apexBtn.setAttribute('tabindex', !isCli ? '0' : '-1');
    document.getElementById('scanner-pane-cli').classList.toggle('hidden', !isCli);
    document.getElementById('scanner-pane-apex').classList.toggle('hidden', isCli);
    if (moveFocus) (isCli ? cliBtn : apexBtn).focus();
  }

  /* ==========================================================================
     EVENT WIRING & BOOTSTRAP
     ========================================================================== */
  function bindEvents() {
    // Language & Theme
    document.getElementById('btn-lang-es').addEventListener('click', function () { applyLanguage('es'); });
    document.getElementById('btn-lang-en').addEventListener('click', function () { applyLanguage('en'); });
    document.getElementById('btn-theme-toggle').addEventListener('click', function () {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Primary Tabs (click + WAI-ARIA Arrow/Home/End keyboard navigation)
    const tabBtns = Array.prototype.slice.call(document.querySelectorAll('.tab-btn'));
    tabBtns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () { switchTab(btn.dataset.tab, false); });
      btn.addEventListener('keydown', function (e) {
        let next = null;
        if (e.key === 'ArrowRight') next = (idx + 1) % tabBtns.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tabBtns.length) % tabBtns.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabBtns.length - 1;
        if (next !== null) {
          e.preventDefault();
          switchTab(tabBtns[next].dataset.tab, true);
        }
      });
    });

    // Tab 1: Simulator
    document.querySelectorAll('[data-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () { applySimPreset(btn.dataset.preset); });
    });
    ['sim-agents', 'sim-actions', 'sim-voice', 'sim-sandbox', 'sim-pool', 'sim-cap', 'sim-trap10x'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', function () {
        syncSimReadouts();
        recomputeSimUpToCurrentHour();
      });
    });
    document.getElementById('sim-btn-play').addEventListener('click', function () {
      if (sim.running) stopSimLoop(); else startSimLoop();
    });
    document.getElementById('sim-btn-loop').addEventListener('click', triggerRunawayLoop);
    document.getElementById('sim-btn-reset').addEventListener('click', resetSim);
    document.getElementById('sim-btn-speed').addEventListener('click', function () {
      sim.speed = sim.speed === 1 ? 2 : 1;
      document.getElementById('sim-btn-speed').textContent = sim.speed + 'x';
      if (sim.running) startSimLoop();
    });

    // Tab 2: Latency Lab
    document.querySelectorAll('[data-lab-scenario]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lab.scenario = btn.dataset.labScenario;
        document.querySelectorAll('[data-lab-scenario]').forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        const cfg = LAB_SCENARIOS[lab.scenario];
        document.getElementById('lab-rate').value = cfg.rate;
        document.getElementById('lab-rate-val').textContent = cfg.rate + ' /s';
        document.getElementById('lab-action-type').value = cfg.actionType;
        resetLab();
      });
    });
    document.getElementById('lab-rate').addEventListener('input', function (e) {
      document.getElementById('lab-rate-val').textContent = e.target.value + ' /s';
    });
    document.querySelectorAll('[data-lab-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () { setLabMode(btn.dataset.labMode); });
    });
    document.getElementById('lab-btn-inject').addEventListener('click', injectLabSpike);
    document.getElementById('lab-btn-reset').addEventListener('click', resetLab);

    // SLDS 2 Native Salesforce Alert Toast interactions
    const sfToastClose = document.getElementById('sf-toast-close');
    if (sfToastClose) sfToastClose.addEventListener('click', hideSfAlertToast);
    const sfToastEl = document.getElementById('sf-alert-toast');
    if (sfToastEl) {
      sfToastEl.addEventListener('mouseenter', function () {
        sfAlertToastPaused = true;
        clearTimeout(sfAlertToastTimer);
      });
      sfToastEl.addEventListener('mouseleave', function () {
        sfAlertToastPaused = false;
        if (sfAlertToastState) scheduleSfAlertAutoHide();
      });
    }

    // Tab 3: CI/CD Credit-Diff
    document.querySelectorAll('[data-pr]').forEach(function (btn) {
      btn.addEventListener('click', function () { applyPrPreset(btn.dataset.pr); });
    });
    ['pr-invocations', 'pr-sandbox-runs', 'pr-action-type', 'pr-trap10x', 'pr-loop-risk', 'pr-wrapped'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', renderCicdAnalysis);
      document.getElementById(id).addEventListener('change', renderCicdAnalysis);
    });
    document.getElementById('pr-btn-copy-md').addEventListener('click', function () {
      const md = document.getElementById('pr-md-preview').textContent;
      copyText(md, state.lang === 'en' ? 'PR Markdown comment copied!' : 'Markdown del comentario PR copiado.');
    });

    // Tab 4: CFO Chargeback, Optimizer & Dispute
    document.getElementById('cfo-dept-tbody').addEventListener('input', function (e) {
      const input = e.target;
      if (!input || !input.dataset || input.dataset.dept === undefined) return;
      const idx = Number(input.dataset.dept);
      const field = input.dataset.field;
      const val = Math.max(0, Number(input.value) || 0);
      if (cfoDepts[idx] && field) {
        cfoDepts[idx][field] = val;
        const row = input.closest('tr');
        const m = computeDeptMetrics(cfoDepts[idx]);
        const cells = row.querySelectorAll('td');
        cells[6].textContent = fmtInt(m.totalCr);
        cells[7].innerHTML = '<strong>' + fmtUsd(m.monthlyUsd, 0) + '</strong>';
        const isOver = m.varianceUsd > 0;
        cells[8].innerHTML = '<span class="badge ' + (isOver ? 'badge-danger' : 'badge-success') + ' mono">' + (isOver ? '+' : '-') + fmtUsd(Math.abs(m.varianceUsd), 0) + '</span>';
        updateCfoTotalsAndOptimizer();
      }
    });

    document.getElementById('cfo-btn-reset-depts').addEventListener('click', function () {
      cfoDepts = DEFAULT_DEPTS.map(function (d) { return Object.assign({}, d); });
      renderCfoTable();
      showToast(state.lang === 'en' ? 'Department matrix restored.' : 'Matriz departamental restaurada.');
    });

    ['opt-seats', 'opt-discount', 'opt-seat-rate', 'opt-aela-floor'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', updateCfoTotalsAndOptimizer);
      document.getElementById(id).addEventListener('change', updateCfoTotalsAndOptimizer);
    });

    document.getElementById('cfo-anomaly-tbody').addEventListener('change', function (e) {
      const cb = e.target;
      if (!cb || cb.dataset.anom === undefined) return;
      const idx = Number(cb.dataset.anom);
      if (cfoAnomalies[idx]) {
        cfoAnomalies[idx].selected = cb.checked;
        renderAnomalies();
      }
    });

    document.getElementById('cfo-btn-csv-chargeback').addEventListener('click', exportChargebackCsv);
    document.getElementById('cfo-btn-csv-dispute').addEventListener('click', exportDisputeCsv);
    document.getElementById('cfo-btn-open-report').addEventListener('click', openForensicDisputeModal);

    // Modals: Scanner & Dispute/Memo
    function openScannerModal() {
      syncScannerCodeSnippets();
      openModal('modal-scanner');
    }
    document.getElementById('btn-open-scanner').addEventListener('click', openScannerModal);
    document.getElementById('btn-footer-scanner').addEventListener('click', openScannerModal);
    document.getElementById('modal-scanner-close').addEventListener('click', closeAllModals);
    document.getElementById('modal-dispute-close').addEventListener('click', closeAllModals);
    document.getElementById('dispute-btn-print').addEventListener('click', function () { window.print(); });
    document.getElementById('dispute-btn-csv-modal').addEventListener('click', exportDisputeCsv);

    // Backdrop, Escape & Focus Trap for Modals
    ['modal-scanner', 'modal-dispute'].forEach(function (id) {
      const overlay = document.getElementById(id);
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeAllModals();
      });
    });
    document.addEventListener('keydown', function (e) {
      const openOverlay = document.querySelector('.modal-overlay:not(.hidden)');
      if (!openOverlay) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeAllModals();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getFocusableElements(openOverlay);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // Scanner Modal internal tabs (click + keyboard) & copy
    document.getElementById('scanner-tab-cli').addEventListener('click', function () { setScannerTab('cli', false); });
    document.getElementById('scanner-tab-apex').addEventListener('click', function () { setScannerTab('apex', false); });
    ['scanner-tab-cli', 'scanner-tab-apex'].forEach(function (id) {
      document.getElementById(id).addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          setScannerTab(id === 'scanner-tab-cli' ? 'apex' : 'cli', true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          setScannerTab('cli', true);
        } else if (e.key === 'End') {
          e.preventDefault();
          setScannerTab('apex', true);
        }
      });
    });
    document.getElementById('scanner-btn-copy-cli').addEventListener('click', function () {
      const cliText = document.getElementById('scanner-cli-code')?.textContent || 'node sf-credit-leak-scanner.mjs --demo';
      copyText(cliText.trim(), state.lang === 'en' ? 'CLI commands copied!' : 'Comandos CLI copiados.');
    });
    document.getElementById('scanner-btn-copy-apex').addEventListener('click', function () {
      copyText(document.getElementById('scanner-apex-code').textContent, state.lang === 'en' ? 'Apex snippet copied!' : 'Snippet Apex copiado.');
    });
    document.getElementById('scanner-btn-run-demo').addEventListener('click', runScannerModalDemo);

    // Tab 5: ROI & Payback Calculator + Guided Executive Tour
    ['roi-actions', 'roi-sandbox', 'roi-voice', 'roi-incidents', 'roi-tier'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', renderRoiModule);
        el.addEventListener('change', renderRoiModule);
      }
    });
    const memoBtn = document.getElementById('roi-btn-export-memo');
    if (memoBtn) memoBtn.addEventListener('click', openCfoApprovalMemo);

    const tourBtn = document.getElementById('btn-guided-tour');
    if (tourBtn) tourBtn.addEventListener('click', function () { showTourStep(0); });
    const tourNextBtn = document.getElementById('tour-btn-next');
    if (tourNextBtn) tourNextBtn.addEventListener('click', function () { showTourStep(tourIndex + 1); });
    const tourStopBtn = document.getElementById('tour-btn-stop');
    if (tourStopBtn) tourStopBtn.addEventListener('click', stopGuidedTour);
  }

  function init() {
    // URL parameter support: ?lang=en|es and ?theme=light|dark (default: SLDS 2 Cosmos Light)
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = params.get('lang');
      if (qLang === 'en' || qLang === 'es') state.lang = qLang;
      const qTheme = params.get('theme');
      if (qTheme === 'dark' || qTheme === 'light') state.theme = qTheme;
    } catch (_err) {
      // Ignore query parse issues in offline file:// mode
    }

    bindEvents();
    applySimPreset('cxi', 26);
    applyPrPreset('pr418');
    renderCfoTable();
    renderAnomalies();
    renderRoiModule();
    applyLanguage(state.lang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
