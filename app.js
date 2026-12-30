/**
 * MeterWard FinOps Guard — Interactive Illustrative Web Simulator (v2.5.1-rc1)
 * Vanilla ES6 • Zero external dependencies • Strict CSP (connect-src 'none')
 * Calibrated to Public Salesforce 2026 Flex Credits List Rate Card (Illustrative):
 *   USD 500 per 100,000 Flex Credits = USD 0.005 / credit
 *   Standard Action: 20 credits (USD 0.10) | Voice: 30 credits (USD 0.15)
 *   Sandbox: 16 credits (USD 0.08) against shared production entitlement
 * All modeled timings, savings, and projections are illustrative assumptions requiring live org benchmarks.
 */

(function () {
  'use strict';

  /* ==========================================================================
     ILLUSTRATIVE RATE CARD CONSTANTS (SALESFORCE 2026 PUBLIC LIST)
     ========================================================================== */
  const RATE = Object.freeze({
    USD_PER_CREDIT: 0.005,        // USD 500 / 100,000 Flex Credits (public list, unverified contract net)
    CREDITS_STANDARD: 20,         // USD 0.10 / standard action
    CREDITS_VOICE: 30,            // USD 0.15 / applicable voice action
    CREDITS_SANDBOX: 16,          // USD 0.08 / sandbox test action (shared pool)
    CREDITS_SIMPLE_PROMPT: 2,     // USD 0.01 / eligible simple or registered external action baseline
    MULESOFT_MONTHLY_USD: 2000,   // USD 2,000/mo illustrative Agent Fabric baseline
    METERWARD_STARTER_ANNUAL_USD: 5090, // USD 5,090/yr Starter prepaid
    METERWARD_PRO_ANNUAL_USD: 15000     // USD 15,000/yr Pro Suite
  });

  /* ==========================================================================
     CANONICAL SYNTHETIC DEMO SNAPSHOT (1:1 PARITY WITH samples/shared-demo-snapshot.json)
     ========================================================================== */
  const CANONICAL_CLI_LINKS = Object.freeze({
    scriptUrl: 'https://github.com/joey7809/meterward-sfdx-2gp/blob/166c73f7087a9c9d2c64bf5577d4445387f66026/scripts/sf-credit-leak-scanner.mjs',
    licenseUrl: 'https://github.com/joey7809/meterward-sfdx-2gp/blob/166c73f7087a9c9d2c64bf5577d4445387f66026/LICENSE-MIT-CLI.txt',
    snapshotUrl: 'https://github.com/joey7809/meterward-sfdx-2gp/blob/166c73f7087a9c9d2c64bf5577d4445387f66026/samples/shared-demo-snapshot.json'
  });

  const CANONICAL_DEMO_SNAPSHOT = Object.freeze({
    "schemaVersion": "2.5.1",
    "datasetId": "meterward-synthetic-demo-v2.5.1",
    "toolVersion": "2.5.1",
    "dataClassification": "SYNTHETIC_DEMO_ILLUSTRATIVE",
    "evidenceBasis": "SYNTHETIC_DEMO_ILLUSTRATIVE",
    "rateCardStatus": "ILLUSTRATIVE_LIST_PRICING_UNVERIFIED",
    "estimateDisclaimer": "ILLUSTRATIVE_LIST_PRICE_ESTIMATE — Not Actual Org Spend",
    "disclaimer": "SYNTHETIC_DEMO_ILLUSTRATIVE: Deterministic synthetic mid-market diagnostic sample modeled at published Salesforce list rates (USD 500 per 100,000 Flex Credits = USD 0.005/credit). Not live customer org telemetry, not audited billing data, and not contracted net pricing.",
    "rateCard": {
      "packSizeCredits": 100000,
      "packPriceUsd": 500,
      "usdPerCredit": 0.005,
      "standardActionCredits": 20,
      "voiceActionCredits": 30,
      "sandboxActionCredits": 16,
      "registeredExternalSimpleActionCredits": 2,
      "effectiveDate": "2026-11-30",
      "rateCardStatus": "ILLUSTRATIVE_LIST_PRICING_UNVERIFIED",
      "notes": "Standard Agentforce actions meter at 20 Flex Credits (prod) / 16 (sandbox) list; applicable voice actions at 30 (prod) / 24 (sandbox) or per-minute depending on plan; 2-credit baseline applies to eligible simple/registered external agent metering scenarios rather than all Agentforce Flows; Data 360 uses tiered consumption. Supply --rate-card <json> with contracted rates."
    },
    "inventory": {
      "sourceType": "Synthetic Mid-Market Demo Snapshot (--demo, SYNTHETIC_DEMO_ILLUSTRATIVE)",
      "targetLabel": "Acme Cloud Logistics Inc. (SYNTHETIC_DEMO_ILLUSTRATIVE — 480-Seat Sample + Full Sandbox)",
      "orgName": "Acme Cloud Logistics (Synthetic Demo Sample)",
      "isSandbox": true,
      "filesScanned": 1284,
      "parseableSfFiles": 1284,
      "malformedXmlFiles": [],
      "unreadableFiles": [],
      "accessDenied": false,
      "activeBots": [
        {
          "name": "Tier1_Support_Deflection_Agent (v4)",
          "file": "bots/Tier1_Support_Deflection_Agent/v4.botVersion-meta.xml",
          "coverageStatus": "UNPROTECTED",
          "guarded": false,
          "evidence": "No FinOpsGuardrailService invocation detected in bot definition or bound actions."
        },
        {
          "name": "SDR_Inbound_Qualifier_Agent (v2)",
          "file": "genAiPlannerBundles/SDR_Inbound_Qualifier_Agent",
          "coverageStatus": "UNPROTECTED",
          "guarded": false,
          "evidence": "No FinOpsGuardrailService invocation detected in planner bundle."
        },
        {
          "name": "Order_Status_Voice_Concierge (v3)",
          "file": "bots/Order_Status_Voice_Concierge/v3.botVersion-meta.xml",
          "coverageStatus": "UNPROTECTED",
          "guarded": false,
          "evidence": "No FinOpsGuardrailService invocation detected in voice agent workflow."
        }
      ],
      "unwrappedBots": [
        {
          "name": "Tier1_Support_Deflection_Agent (v4)",
          "file": "bots/Tier1_Support_Deflection_Agent/v4.botVersion-meta.xml",
          "coverageStatus": "UNPROTECTED",
          "guarded": false
        },
        {
          "name": "SDR_Inbound_Qualifier_Agent (v2)",
          "file": "genAiPlannerBundles/SDR_Inbound_Qualifier_Agent",
          "coverageStatus": "UNPROTECTED",
          "guarded": false
        },
        {
          "name": "Order_Status_Voice_Concierge (v3)",
          "file": "bots/Order_Status_Voice_Concierge/v3.botVersion-meta.xml",
          "coverageStatus": "UNPROTECTED",
          "guarded": false
        }
      ],
      "protectedBots": [],
      "unverifiedBots": [],
      "genAiFunctions": [
        {
          "name": "Lookup_Shipment_And_Draft_Reply",
          "file": "genAiFunctions/Lookup_Shipment_And_Draft_Reply.genAiFunction-meta.xml",
          "coverageStatus": "UNPROTECTED",
          "guarded": false
        },
        {
          "name": "Auto_Enrich_Lead_With_Prompt",
          "file": "genAiFunctions/Auto_Enrich_Lead_With_Prompt.genAiFunction-meta.xml",
          "coverageStatus": "UNPROTECTED",
          "guarded": false
        },
        {
          "name": "Create_Case_And_Escalate",
          "file": "genAiFunctions/Create_Case_And_Escalate.genAiFunction-meta.xml",
          "coverageStatus": "UNPROTECTED",
          "guarded": false
        }
      ],
      "hasGuardrailWrapper": false,
      "guardrailArtifacts": [],
      "resourceCoverage": {
        "protected": 0,
        "unprotected": 10,
        "unverified": 0,
        "exemptFramework": 0,
        "testClasses": 0
      },
      "trapFlows": [
        {
          "name": "Case_AfterSave_Agent_Summary_And_Tag",
          "file": "flows/Case_AfterSave_Agent_Summary_And_Tag.flow-meta.xml",
          "coverageStatus": "UNPROTECTED",
          "reasons": [
            "Unfiltered DML-to-AI Fan-Out Risk (Missing Entry Filter / ISCHANGED Guard): RecordAfterSave Flow invokes generatePromptResponse on Case edits without entry criteria or budget check",
            "Updates Case.AI_Summary__c which can re-trigger downstream Messaging automation"
          ]
        },
        {
          "name": "Lead_Bulk_Enrichment_Loop_Flow",
          "file": "flows/Lead_Bulk_Enrichment_Loop_Flow.flow-meta.xml",
          "coverageStatus": "UNPROTECTED",
          "reasons": [
            "Flow <loops> invokes Agentforce/Prompt action per record inside bulk batches (unbounded fan-out burn risk)"
          ]
        }
      ],
      "trapTriggers": [
        {
          "name": "CaseAfterUpdateTrigger",
          "file": "triggers/CaseAfterUpdateTrigger.trigger",
          "coverageStatus": "UNPROTECTED",
          "reasons": [
            "After-update trigger on Case lacks static recursion guard and enqueues PromptSummarizerQueueable on DML"
          ]
        }
      ],
      "trapApex": [
        {
          "name": "PromptSummarizerQueueable",
          "file": "classes/PromptSummarizerQueueable.cls",
          "coverageStatus": "UNPROTECTED",
          "reasons": [
            "Chained Queueable invokes ConnectApi.EinsteinLLM without per-resource budget guardrail or max-depth cap"
          ]
        }
      ],
      "consumptionAlerts": [],
      "digitalWalletFlows": [],
      "aggressiveDataStreams": [
        {
          "name": "CRM_CaseHistory_FullSync",
          "file": "dataStreams/CRM_CaseHistory_FullSync.dataStream-meta.xml",
          "schedule": "EVERY_15_MINUTES",
          "mode": "FULL_REFRESH"
        }
      ],
      "aggressiveCalculatedInsights": [
        {
          "name": "CXI_Account_360_Propensity_Score",
          "file": "mktCalcInsightObjectDefs/CXI_Account_360_Propensity_Score.mktCalcInsightObjectDef-meta.xml",
          "schedule": "HOURLY (24x7 including weekends — verify downstream activation demand)"
        }
      ],
      "dataSpaces": [
        "default"
      ],
      "usageEventMapped": false,
      "notes": [
        "SYNTHETIC_DEMO_ILLUSTRATIVE dataset: all counts and USD projections are modeled examples, NOT actual org telemetry or invoiced spend.",
        "Modeled using illustrative public Salesforce list pricing (USD 500 / 100,000 Flex Credits = USD 0.005/credit). Prepaid unused credits, enterprise discounts, or flat-rate entitlements change marginal cash impact.",
        "Simulated Sandbox QA suite models 14,500 Agentforce actions/month at 16 Flex Credits each (USD 0.08/action list) against shared tenant entitlement."
      ]
    },
    "analysis": {
      "status": "SYNTHETIC_DEMO_ILLUSTRATIVE",
      "evidenceBasis": "SYNTHETIC_DEMO_ILLUSTRATIVE",
      "rateCardStatus": "ILLUSTRATIVE_LIST_PRICING_UNVERIFIED",
      "estimateDisclaimer": "ILLUSTRATIVE_LIST_PRICE_ESTIMATE — Not Actual Org Spend",
      "riskScore": 92,
      "riskTier": "CRITICAL",
      "riskColor": "#dc2626",
      "estimatedMonthlyCredits": 1611000,
      "estimatedMonthlyLeakUsd": 8055,
      "estimatedAnnualizedWasteUsd": 96660,
      "runawayIncidentP95Usd": 32416,
      "benchmarkPercentile": null,
      "totalMonthlyCredits": 1611000,
      "totalMonthlyUsd": 8055,
      "totalAnnualUsd": 96660,
      "totalP95Usd": 32416,
      "scoreBreakdown": [
        {
          "label": "Unwrapped Active Agents (Per-Resource)",
          "points": 23,
          "max": 25
        },
        {
          "label": "Unfiltered DML-to-AI Fan-Out Risk",
          "points": 22,
          "max": 25
        },
        {
          "label": "Digital Wallet Alert Coverage",
          "points": 20,
          "max": 20
        },
        {
          "label": "Data 360 Stream/CXI Efficiency",
          "points": 12,
          "max": 15
        },
        {
          "label": "Usage DLO Data Space Mapping",
          "points": 10,
          "max": 10
        },
        {
          "label": "Sandbox Shared-Pool Exposure",
          "points": 5,
          "max": 5
        }
      ],
      "counts": {
        "critical": 3,
        "high": 3,
        "medium": 0,
        "info": 0,
        "pass": 0,
        "notEvaluated": 0
      },
      "findings": [
        {
          "id": "FIN-001",
          "severity": "P0 CRITICAL",
          "status": "DETECTED",
          "category": "Active Agents Without Per-Resource Guardrail",
          "title": "3 active Agentforce BotVersion / GenAiPlannerBundle(s) running with UNPROTECTED guardrail status (0 protected / 3 unprotected)",
          "components": [
            "Tier1_Support_Deflection_Agent (v4) [UNPROTECTED]",
            "SDR_Inbound_Qualifier_Agent (v2) [UNPROTECTED]",
            "Order_Status_Voice_Concierge (v3) [UNPROTECTED]"
          ],
          "evidence": "Per-resource inspection found zero FinOpsGuardrailService.checkBudget invocations bound to these 3 agents. Native Digital Wallet provides monitoring and alerts but avoids automatic service interruption at 100% consumption.",
          "estimateBasis": "ILLUSTRATIVE_LIST_PRICE_ESTIMATE — Not Actual Org Spend",
          "estimatedMonthlyCredits": 144000,
          "estimatedMonthlyLeakUsd": 720,
          "p95SpikeUsd": 2736,
          "monthlyCredits": 144000,
          "monthlyUsd": 720,
          "p95Usd": 2736,
          "remediation": "Instrument each Agentforce custom Action/Subflow individually with a pre-flight budget check in Observe-Only mode first, then validate durable caps and authorized kill-switch policies in Sandbox."
        },
        {
          "id": "FIN-002",
          "severity": "P0 CRITICAL",
          "status": "DETECTED",
          "category": "Unfiltered DML-to-AI Fan-Out Risk",
          "title": "4 Flow / Apex Trigger / Async automation(s) flagged for Unfiltered DML-to-AI Fan-Out Risk (Missing Entry Filter / ISCHANGED Guard)",
          "components": [
            "Case_AfterSave_Agent_Summary_And_Tag [Flow | UNPROTECTED] — Unfiltered DML-to-AI Fan-Out Risk (Missing Entry Filter / ISCHANGED Guard)",
            "Lead_Bulk_Enrichment_Loop_Flow [Flow | UNPROTECTED] — Flow <loops> invokes Agentforce/Prompt action per record inside bulk batches",
            "CaseAfterUpdateTrigger [Trigger | UNPROTECTED] — After-update trigger lacks static recursion guard and enqueues AI work",
            "PromptSummarizerQueueable [Apex | UNPROTECTED] — Chained Queueable invokes ConnectApi.EinsteinLLM without budget guardrail or depth cap"
          ],
          "evidence": "Record-triggered Flows without entry filters or ISCHANGED guards, Flow <loops> calling Prompt/AI actions, unguarded after-update Apex Triggers, and self-chaining Queueables can amplify standard 20-credit Agentforce actions across bulk updates. High invocation frequency indicates fan-out exposure; verify actual wasted spend in TenantEnrichedUsageEvent__dll.",
          "estimateBasis": "ILLUSTRATIVE_LIST_PRICE_ESTIMATE — Not Actual Org Spend",
          "estimatedMonthlyCredits": 580000,
          "estimatedMonthlyLeakUsd": 2900,
          "p95SpikeUsd": 13050,
          "monthlyCredits": 580000,
          "monthlyUsd": 2900,
          "p95Usd": 13050,
          "remediation": "Eliminate Action Calls inside Flow <loops>, add strict entry criteria / ISCHANGED guards and static Apex recursion guards (Set<Id>), bulkify prompt inputs, and run pre-deploy CI/CD credit-diff checks on every PR."
        },
        {
          "id": "FIN-003",
          "severity": "P0 CRITICAL",
          "status": "DETECTED",
          "category": "Digital Wallet Alert Coverage",
          "title": "Zero TenantConsumptionAlert or Digital Wallet threshold Flows detected in org telemetry",
          "components": [
            "TenantConsumptionAlert (0 configured)",
            "Digital Wallet Consumption Threshold Flows (0 active)"
          ],
          "evidence": "Salesforce Digital Wallet consumption alerts require explicit activation. Native alerts notify administrators without halting execution and reflect Digital Wallet pipeline refresh latency.",
          "estimateBasis": "ILLUSTRATIVE_LIST_PRICE_ESTIMATE — Not Actual Org Spend",
          "estimatedMonthlyCredits": 160000,
          "estimatedMonthlyLeakUsd": 800,
          "p95SpikeUsd": 4000,
          "monthlyCredits": 160000,
          "monthlyUsd": 800,
          "p95Usd": 4000,
          "remediation": "Enable native 50%/75%/90% Digital Wallet threshold alerts and verify an active Default Workflow User today (USD 0 native config), then pair with verified per-agent budget policies."
        },
        {
          "id": "FIN-004",
          "severity": "P1 HIGH",
          "status": "DETECTED",
          "category": "Data 360 Idle & High-Frequency Schedules",
          "title": "2 Data Stream(s) / Calculated Insight(s) running aggressive Full-Refresh or hourly schedules",
          "components": [
            "CRM_CaseHistory_FullSync [DataStream: EVERY_15_MINUTES / FULL_REFRESH]",
            "CXI_Account_360_Propensity_Score [CXI: HOURLY (24x7 including weekends — verify downstream activation demand)]"
          ],
          "evidence": "High-frequency FULL_REFRESH Data Streams and 24x7 hourly Calculated Insights (CXIs) can consume tiered Data 360 credits continuously even when downstream activations are idle. Verify actual metered units against your contract tiers.",
          "estimateBasis": "ILLUSTRATIVE_LIST_PRICE_ESTIMATE — Not Actual Org Spend",
          "estimatedMonthlyCredits": 420000,
          "estimatedMonthlyLeakUsd": 2100,
          "p95SpikeUsd": 7350,
          "monthlyCredits": 420000,
          "monthlyUsd": 2100,
          "p95Usd": 7350,
          "remediation": "Switch eligible Data Streams from FULL_REFRESH to Incremental/Upsert, adjust non-real-time CXIs to business-hours or daily schedules, and retire unconsumed CXIs."
        },
        {
          "id": "FIN-005",
          "severity": "P1 HIGH",
          "status": "DETECTED",
          "category": "Forensic Billing & Telemetry Gap",
          "title": "TenantEnrichedUsageEvent__dll is NOT mapped to a Data Space in org telemetry",
          "components": [
            "Data Lake Object: TenantEnrichedUsageEvent__dll (Unmapped)"
          ],
          "evidence": "Without mapping TenantEnrichedUsageEvent__dll into a Data Space, FinOps/Admin teams cannot run granular attribution queries by resource/environment or reconcile usage exports against invoices.",
          "estimateBasis": "ILLUSTRATIVE_LIST_PRICE_ESTIMATE — Not Actual Org Spend",
          "estimatedMonthlyCredits": 75000,
          "estimatedMonthlyLeakUsd": 375,
          "p95SpikeUsd": 1800,
          "monthlyCredits": 75000,
          "monthlyUsd": 375,
          "p95Usd": 1800,
          "remediation": "In Data 360 Setup -> Data Spaces -> default (or FinOps Data Space) -> Add Data -> map Data Lake Object TenantEnrichedUsageEvent__dll (USD 0 native configuration)."
        },
        {
          "id": "FIN-006",
          "severity": "P1 HIGH",
          "status": "DETECTED",
          "category": "Sandbox Shared-Pool Exposure",
          "title": "Sandbox Agentforce execution consumes 16 Flex Credits (USD 0.08 list)/action against shared tenant entitlement",
          "components": [
            "Sandbox Org Fleet (Digital Wallet cards/actions availability differs inside Sandboxes)"
          ],
          "evidence": "Under Flex Credits usage-based plans, sandbox and scratch org Agentforce actions draw from shared tenant entitlements at 16 Flex Credits/action (list), while in-sandbox Digital Wallet card/action availability differs from production. Verify contract terms and production Digital Wallet rollup.",
          "estimateBasis": "ILLUSTRATIVE_LIST_PRICE_ESTIMATE — Not Actual Org Spend",
          "estimatedMonthlyCredits": 232000,
          "estimatedMonthlyLeakUsd": 1160,
          "p95SpikeUsd": 3480,
          "monthlyCredits": 232000,
          "monthlyUsd": 1160,
          "p95Usd": 3480,
          "remediation": "Enforce conservative sandbox budget policies, mock LLM/Prompt calls in automated QA suites, and run pre-deploy credit diffs before promoting Flows/Agents."
        }
      ]
    }
  });

  /* ==========================================================================
     BILINGUAL I18N DICTIONARY (ES / EN — HONEST MW-24 / MW-27 ALIGNED)
     ========================================================================== */
  const I18N = {
    es: {
      skipToMain: 'Saltar al contenido principal',
      trustBadge: 'Núcleo Zero-Egress (0 Callouts HTTP Salientes en Apex/LWC; Alcance AppExchange Security Review Pendiente)',
      rateCardLabel: 'Tarifario Lista 2026 (Ilustrativo):',
      rateCardDetails: 'USD 500 / 100k cr (USD 0.005) • 20 cr = USD 0.10 • Voz 30 cr = USD 0.15 • Sandbox 16 cr',
      brandSubtitle: 'Guardrails FinOps Independientes para Agentforce y Data 360, Diff CI/CD Pre-Deploy y Revisión de Variaciones',
      ctaGuidedTour: 'Tour Ejecutivo 60s',
      ctaScannerBtn: 'Muestra Canónica y CLI (MIT)',
      tab1Title: 'Bill-Shock y Bucle Runaway',
      tab2Title: 'Lab Circuit-Breaker 3 Capas',
      tab3Title: 'CI/CD Credit-Diff y Sandbox',
      tab4Title: 'Reparto CFO y Variaciones',
      tab5Title: 'ROI CFO y Competencia',
      roiTag: 'ROI',
      liveTag: 'MODELO',
      tourNext: 'Siguiente Paso ->',
      tourFinish: 'Finalizar Tour',
      tourStop: 'Salir del Tour',
      valPill1Num: 'Configuración Guiada',
      valPill1: 'Subflow Preconstruido • Observe-Only por Defecto • Sin MuleSoft',
      valPill2Num: 'Núcleo Zero-Egress',
      valPill2: '0 Callouts HTTP Salientes en Apex/LWC (Revisión AppExchange Pendiente)',
      valPill3: 'Pool Compartido de Producción Sin Sub-Cuotas Nativas de Sandbox',
      valPill4Num: 'Modelo Ilustrativo',
      valPill4: 'Solo Supuestos Modelados • Requiere Benchmark en Org Real',
      sfToastTitle: 'Alerta Nativa de Salesforce Simulada',
      sfToastMsg: 'Notificación Campana Salesforce + Correo Admin vía Messaging.CustomNotification — Núcleo Zero-Egress (0 callouts HTTP en Apex/LWC; alcance AppExchange Security Review pendiente)',
      sfToastDismissAria: 'Cerrar alerta nativa de Salesforce',

      simOutputBadge: 'SALIDA DE SIMULACIÓN ILUSTRATIVA',
      cfoIllustrativeNote: 'Solo supuestos modelados — CSV de reparto estimado (validar esquema y BillingPeriodEnd antes de importar en ERP/FOCUS) y variaciones ilustrativas que requieren revisión contractual humana.',

      archTitle: 'Destacados de Arquitectura Salesforce 2GP v2.5.1-rc1',
      archSub: 'Configuración Guiada + Subflow Preconstruido con valores seguros Observe-Only y Núcleo Zero-Egress (0 Callouts HTTP Salientes en Apex/LWC; Alcance AppExchange Security Review Pendiente).',
      arch1Title: 'Subflow Preconstruido Arrastrar y Soltar',
      arch1Desc: 'Arrastra en Flow Builder para control presupuestal Capa 1 (los tiempos de Platform Cache son Supuestos de Escenario Modelados que requieren benchmark en org real).',
      arch2Title: 'Configuración Guiada + Valores Post-Instalación',
      arch2Desc: 'Inicializa valores seguros Observe-Only y retención nocturna al instalar; luego el administrador vincula políticas y umbrales con Configuración Guiada.',
      arch3Title: 'Alertas Nativas Campana y Correo (Núcleo Zero-Egress)',
      arch3Desc: 'Envía Campana Lightning + Correo Admin vía FinOpsAlertDispatcher con 0 callouts HTTP salientes en Apex/LWC (alcance AppExchange Security Review pendiente).',
      arch4Title: 'Cadencia Programada de Watchdog Cada 15 Min',
      arch4Desc: 'Consulta cada 15 minutos agentes sin wrapper (cadencia cron, NO latencia garantizada — acotada por el rezago de telemetría de Digital Wallet / DLO).',

      roiHeading: 'Modelo de Sensibilidad CFO, Calculadora ROI Honesta y Comparativa Competitiva',
      roiSubheading: 'Evalúa con transparencia escenarios de ROI positivo y negativo — incluyendo ahorro marginal USD 0 en créditos prepagos sin usar y factor de solapamiento (excluye esfuerzo de implementación).',
      roiExportMemo: 'Exportar Memo CFO Ilustrativo (PDF)',
      roiInputsTitle: 'Perfil de Tu Org Salesforce',
      roiLblActions: 'Acciones Agentforce / Mes (Prod)',
      roiLblSandbox: 'Proporción Sandbox QA (16 cr, Pool Compartido)',
      roiLblVoice: 'Proporción Acciones Voz (30 cr vs 20 cr)',
      roiLblIncidents: 'Incidentes Runaway Evitados / Año',
      roiInc0: '0 — Solo Reducción Operativa',
      roiInc1: '1 Bucle / año (Riesgo de Estrés Modelado)',
      roiInc2: '2 Bucles Mayores / año (Riesgo de Estrés)',
      roiLblTier: 'Plan MeterWard',
      roiTierStarter: 'Starter — USD 5,090 / año',
      roiTierPro: 'Pro Suite — USD 15,000 / año',
      roiTierSi1: 'SI Partner Entry (1 Org Cliente) — USD 6,600 / año',
      roiTierSi: 'SI Pod 5 Orgs — USD 42,000 / año',
      roiLblSpendBasis: 'Exposición Marginal en Efectivo (Ahorro Directo)',
      roiSpendMarginal: '100% Gasto Marginal / Overage en Efectivo',
      roiSpendPartial: '50% Marginal en Efectivo / 50% Pool Prepago',
      roiSpendPrepaid: '0% Marginal (Créditos Prepagos Sin Usar = USD 0 Ahorro)',
      roiLblIncMarginal: 'Exposición Marginal Explícita en Incidentes',
      roiIncMargAuto: 'Seguir Base de Gasto Directo (0% si es Prepago Sin Usar)',
      roiIncMarg100: '100% — El Incidente Genera Overage Explícito en Efectivo',
      roiIncMarg50: '50% — Overage Parcial en Efectivo / Colchón Prepago',
      roiIncMarg0: '0% — Absorbido por Pool Prepago Sin Usar (USD 0 Efectivo)',
      roiLblWastePct: 'Reducción Operativa Modelada',
      roiLblRealization: 'Factor de Solapamiento / Realización',
      roiIncWasteToggle: 'Incluir Ahorro Operativo Modelado',
      roiIncWasteSub: 'Desactiva para evaluar sensibilidad de incidentes por separado',
      roiIncRiskToggle: 'Incluir Sensibilidad de Incidentes (No Efectivo)',
      roiIncRiskSub: 'Se separa de la recuperación en efectivo y aplica ajuste sin solapamiento',
      roiKpiNetValue: 'Valor Neto Directo en Efectivo',
      roiNetSub: 'Ahorro Directo − Licencia (Excl. Incidentes)',
      roiKpiNetPct: 'ROI Directo en Efectivo (%)',
      roiKpiPayback: 'Recuperación en Efectivo',
      roiKpiGross: 'Sensibilidad con Riesgo (Hipotética)',
      roiBreakdownTitle: 'Desglose Transparente del ROI Modelado (Excluye Implementación)',
      roiBreakdownSub: 'Distingue claramente Beneficio Bruto / Licencia vs ROI Neto Anual, y modela explícitamente créditos prepagos sin usar y solapamiento.',
      compTitle: 'Benchmark Competitivo Independiente (Comparativa Honesta)',
      compSub: 'Comparación transparente entre MeterWard 2GP, Digital Wallet nativo, MuleSoft Agent Fabric y scripts internos.',
      compColCap: 'Capacidad FinOps',
      compColDiy: 'Flows / Scripts DIY',

      simHeading: 'Simulador de Bill-Shock y Bucle Runaway (Escenario Modelado)',
      simSubheading: 'Compara bajo supuestos transparentes cómo Salesforce Digital Wallet factura overages en mora sin tope duro vs. un tope modelado en MeterWard 2GP (requiere benchmark en org real).',
      presetsLabel: 'Escenarios ilustrativos:',
      presetCxi: 'Escenario Estrés CXI (6.2M cr)',
      presetPrompt: 'Bucle Nocturno Prompt Builder',
      presetMidmarket: 'Flota Mid-Market (6 Agentes)',
      btnPlay: 'Iniciar Simulación',
      btnPause: 'Pausar',
      btnTriggerLoop: 'Disparar Bucle Runaway',
      btnReset: 'Reiniciar',
      simWindow: 'Ventana Operativa (72h):',
      loopIdle: 'Tráfico Normal',
      loopActive: 'BUCLE RUNAWAY ACTIVO',
      simParamsTitle: 'Parámetros Modelados de la Org',
      lblAgents: 'Agentes Agentforce Activos',
      lblActionsHr: 'Acciones Base / Hora',
      lblVoiceMix: 'Mix Voz (30 cr vs 20 cr Std)',
      lblSandboxMix: 'Tráfico Sandbox QA (16 cr, Pool Compartido)',
      lblPool: 'Pool Prepago Mensual (Flex Credits)',
      lblHardCap: 'Tope Duro MeterWard (Hard Cap 72h)',
      lblInflight: 'Ventana de Lote en Vuelo (Modelo de Exceso)',
      optInflight0: '0 cr — Tope Exacto en Umbral (USD 0 exceso)',
      optInflight2000: '2,000 cr — Lote Asíncrono Modelado (USD 10)',
      optInflight10000: '10,000 cr — Alta Concurrencia Modelada (USD 50)',
      lblTrap10x: 'Multiplicador Fan-Out DML-a-IA Sin Filtro',
      lblTrap10xSub: 'Aplica factor explícito 2.0x durante bucles si los Flows/Triggers carecen de filtros de entrada',
      unguardedEyebrow: 'ORG SIN FINOPS GUARD',
      unguardedTitle: 'Digital Wallet Pasivo',
      guardedEyebrow: 'ORG CON METERWARD FINOPS GUARD (2GP)',
      guardedTitle: 'Circuit-Breaker Modelado',
      kpiCreditsBurned: 'Flex Credits Quemados',
      kpiTotalCost: 'Costo Acumulado',
      kpiOverage: 'Overage en Mora (Sin Tope Duro):',
      kpiSandboxBlind: 'Gasto Sandbox en Pool Compartido (16 cr):',
      kpiCreditsCapped: 'Flex Credits (Con Tope)',
      kpiGuardedCost: 'Gasto Protegido Modelado',
      kpiLiveSaved: 'Ahorro Modelado vs Bill-Shock:',
      zeroExtraCr: 'Sin invocaciones Agentforce en núcleo guardrail (Supuesto Modelado)',
      chartBurnTitle: 'Curva de Burn Rate Acumulado (USD y Flex Credits — 72 Horas)',
      chartBurnSub: 'Pasa el cursor sobre la gráfica para inspeccionar cada hora y el punto exacto de corte modelado.',
      legUnguarded: 'Sin FinOps Guard',
      legGuarded: 'Con MeterWard Guard',
      legPool: 'Pool Prepago',
      legCap: 'Tope Duro MeterWard',

      labHeading: 'Lab de Modelado Circuit-Breaker 3 Capas (Supuestos de Escenario)',
      labSubheading: 'Solo modelado de estrés — NO mediciones en org real. Compara límites arquitectónicos entre Digital Wallet, STDM, Flows con wrapper y la cadencia cron de 15 min del Watchdog (Requiere Benchmark en Org Real).',
      labScenCustom: 'Tormenta Flow / Invocable Custom',
      labScenNative: 'Bucle Bot Nativo Sin Wrapper',
      labScenWatchdog: 'Agente Sin Wrapper (Cadencia Watchdog 15m)',
      labScenCascade: 'Cascada Bulk Data Loader + Fan-Out DML',
      labPolicyMode: 'Modo de Ejecución',
      labModeArmed: 'Armado (Corte Auto)',
      labModeObserve: 'Observe-Only (Alerta)',
      labSpikeRate: 'Intensidad del Pico (Acciones / seg)',
      labActionCost: 'Tipo de Acción Impactada',
      labTelemetryLag: 'Latencia de Telemetría (Rezago Digital Wallet)',
      optLag15m: '15m (Cadencia Cron / Telemetría Local — 900s)',
      optLag1h: '1h (Rezago Digital Wallet — 3,600s)',
      optLag2h: '2h (Rezago Digital Wallet — 7,200s)',
      optLag3h: '3h (Rezago Pico Digital Wallet — 10,800s)',
      optStd: 'Agentforce Estándar (20 cr = USD 0.10)',
      optVoice: 'Agentforce Voz (30 cr = USD 0.15)',
      optTrap: 'Fan-Out DML-a-IA Sin Filtro (20 cr/acción)',
      btnInjectSpike: 'Inyectar Pico de Tráfico',
      labBannerTitle: 'Listo para modelar estrés:',
      labBannerIdle: 'Pulsa "Inyectar Pico de Tráfico" para comparar exposición modelada en las 5 capas. Todos los tiempos son Supuestos de Escenario Modelados (Requieren Benchmark en Org Real); 15m es la cadencia cron del Watchdog, NO latencia garantizada.',
      labRaceTitle: 'Límites Modelados de Detección y Corte — 5 Capas Comparadas',
      labScaleNote: 'Supuestos de Escenario Modelados (Requiere Benchmark en Org Real)',
      laneDwTitle: 'Salesforce Digital Wallet (Nativo)',
      laneStdmTitle: 'Agentforce Observability / STDM (Nativo)',
      laneL1Title: 'MeterWard Capa 1 — Wrapper SDK / Subflow Guardrail',
      laneL1Badge: 'Supuesto Inline (Req. Benchmark)',
      laneL2Title: 'MeterWard Capa 2 — Kill-Switch Asíncrono + Cron Watchdog 15m',
      laneL2Badge: 'Async + Cron 15m (Acotado por Lag)',
      laneL3Title: 'MeterWard Capa 3 — Conciliación Programada',
      laneL3Badge: 'Programado • Aplican Límites Org',
      laneNoHardStop: 'SIN TOPE DURO',
      laneTelemetryOnly: 'SOLO TELEMETRÍA',
      laneDwDesc: 'Rezago telemetría: pipeline multi-hora • Solo alerta pasiva (50/80/100%) • Pool compartido de producción sin sub-cuotas nativas de Sandbox',
      laneStdmDesc: 'Supuesto de refresco ~5 min • Trazas de calidad/RAG/latencia • Sin límite financiero duro',
      laneL1Desc: 'MeterWard_Budget_Check_Subflow / FinOpsGuardrailService.checkBudget() • Platform Cache (local.FinOpsGuard) • Supuesto de Escenario Modelado (Requiere Benchmark en Org Real)',
      laneL2Desc: 'FinOpsAnomalyWatchdogScheduler (cadencia cron 15m, NO latencia garantizada) -> FinOps_Circuit_Trip__e -> AgentKillSwitchQueueable -> BotVersionActivation (InActive)',
      laneL3Desc: 'DigitalWalletTelemetryService • Consulta de uso sobre TenantEnrichedUsageEvent__dll + batch de conciliación',
      pipeTitle: 'Flujo On-Platform 2GP (0 Callouts HTTP Salientes en el Núcleo)',
      pipeNode1: 'Cache.Org.get(\'local.FinOpsGuard\') — Supuesto de Escenario Modelado (Requiere Benchmark en Org Real)',
      pipeNode2: 'Agregación async sin UNABLE_TO_LOCK_ROW',
      pipeNode3: 'Disparo desacoplado sin MIXED_DML_OPERATION',
      pipeNode4: 'BotVersionActivationStatus.InActive (Queueable Asíncrono — Supuesto Modelado, Requiere Benchmark en Org Real)',
      pipeNode5Title: 'FinOpsAlertDispatcher + Auditoría + Capa 3',
      honestyTitle: 'Nota de Honestidad Técnica (Supuestos Modelados y Límites de Rezago):',
      honestyBody: 'El corte inline aplica SOLO a Flows/Apex envueltos con MeterWard_Budget_Check_Subflow o checkBudget() (los tiempos son Supuestos de Escenario Modelados que requieren benchmark en org real). Para agentes sin wrapper, 15 minutos es la cadencia cron de FinOpsAnomalyWatchdogScheduler — NO latencia garantizada; la exposición previa a actuar depende del rezago de telemetría Digital Wallet / DLO (ej. 2h a 60 acciones/s × 20 cr × USD 0.005 = USD 43,200 en escenario de estrés, no un tope garantizado). Núcleo Zero-Egress (0 Callouts HTTP Salientes en Apex/LWC; Alcance AppExchange Security Review Pendiente).',
      traceTitle: 'Registro de Traza Modelada (Ilustrativo)',

      cicdHeading: 'Estimador CI/CD Credit-Diff y Sandbox Pre-Deploy',
      cicdSubheading: 'Análisis estático previo al despliegue para Flows, Triggers y Apex. Los Sandboxes consumen 16 Flex Credits/acción del pool compartido de producción sin sub-cuotas nativas en Digital Wallet.',
      pr418Chip: 'PR #418 (Fan-Out DML Sin Filtro)',
      pr422Chip: 'PR #422 (Bucle Queueable)',
      pr431Chip: 'PR #431 (Data 360 Ocioso)',
      pr439Chip: 'PR #439 (Protegido PASS)',
      prCustomChip: 'PR Personalizado',
      prParamsTitle: 'Parámetros del Pull Request (What-If Modelado)',
      prInvocations: 'Invocaciones Estimadas / Mes (Prod)',
      prSandboxRuns: 'Ejecuciones QA en Sandbox / Mes (16 cr)',
      prActionType: 'Tipo de Acción Base en PR',
      prOptPrompt: 'Prompt / Acción Simple Elegible (2 cr = USD 0.01)',
      prOptStd: 'Acción Estándar Agentforce (20 cr = USD 0.10)',
      prOptVoice: 'Turno Voz Agentforce (30 cr = USD 0.15)',
      prTrapToggle: 'Riesgo Fan-Out DML-a-IA Sin Filtro',
      prTrapSub: 'Automatización disparada por registro invoca acciones IA sin filtro ISCHANGED() / entrada',
      prLoopToggle: 'Riesgo de Bucle Queueable / Recursión',
      prLoopSub: 'Re-encolado sin tope o bucle en Flow sobre Prompt Builder',
      prWrappedToggle: 'Envuelto con FinOpsGuardrailService',
      prWrappedSub: 'Incluye checkBudget() (Supuesto Modelado — Req. Benchmark) + pre-filtro determinista',
      prKpiProd: 'Costo Mensual Prod (20/30 cr)',
      prKpiSandbox: 'Costo Mensual Sandbox (16 cr)',
      prKpiAnnual: 'Impacto Anual Combinado',
      prRateNote: 'Tarifario Lista 2026 (USD 0.005/cr)',
      prKpiSavings: 'Ahorro Modelado con Remediación',
      prSavingsSub: 'Pre-filtro + Wrapper Guardrail',
      prFindingsTitle: 'Hallazgos del Motor Estático (cicd-credit-diff.mjs)',
      prDiffTitle: 'Remediación Exacta Recomendada (Diff)',
      prBotTitle: 'Vista Previa del Comentario Automático en GitHub / Gearset / Copado',
      btnCopyMd: 'Copiar Markdown PR',

      cfoHeading: 'Reparto Estimado CFO, Sensibilidad Contractual y Revisión de Variaciones',
      cfoSubheading: 'CSV de reparto estimado por centro de costos (validar esquema y BillingPeriodEnd antes de importar en ERP/FOCUS), sensibilidad contractual, variaciones ilustrativas pendientes de revisión y vistas imprimibles.',
      btnExportCsv: 'Descargar CSV de Reparto Estimado',
      btnExportDisputeCsv: 'CSV de Variaciones Potenciales',
      btnPrintReport: 'Vista Imprimible de Variaciones (PDF)',
      cfoKpiCr: 'Consumo Mensual Total (Modelo)',
      cfoKpiMo: 'Gasto Mensual (Tarifario Lista)',
      cfoKpiYr: 'Run-Rate Anual Proyectado',
      cfoKpiOver: 'Departamentos Sobre Presupuesto',
      cfoMatrixTitle: 'Matriz Editable de Reparto Estimado por Departamento (CSV — Validar Antes de ERP)',
      cfoMatrixSub: 'Edita volúmenes Estándar (20 cr), Voz (30 cr), Sandbox (16 cr) o Presupuestos para recalcular asignaciones y exportaciones modeladas.',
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
      optTitle: 'Sensibilidad Contractual en Vivo (4 Modelos Salesforce 2026)',
      optSub: 'Compara demanda anualizada modelada entre Flex Credits PayGo, Profile/Seat Pricing, AELA y MuleSoft Agent Fabric (tarifas ilustrativas).',
      optSeats: 'Usuarios / Asientos Agentforce',
      optDiscount: 'Descuento Order Form (%)',
      optSeatTier: 'Tarifa Profile / Seat Pricing',
      optSeat125: 'Employee Add-on (USD 125 / usr / mes)',
      optSeat250: 'Hybrid Profile Tier (USD 250 / usr / mes)',
      optSeat550: 'Agentforce 1 Edition (USD 550 / usr / mes)',
      optAelaFloor: 'Compromiso Mínimo AELA',
      optAela250: 'Mid-Market AELA (USD 250,000 / año)',
      optAela500: 'Enterprise AELA (USD 500,000 / año)',
      anomTitle: 'Revisor Ilustrativo de Posibles Variaciones de Facturación (Muestra)',
      anomSub: 'Cruce ilustrativo entre telemetría de muestra y líneas facturadas. El uso conjunto de CXI y Agentforce NO prueba doble cobro — requiere conciliación contractual y aprobación humana.',
      disputeRecoverable: 'Posible Variación Seleccionada (Pendiente de Revisión):',
      thSel: 'Sel',
      thPeriod: 'Período',
      thCategory: 'Posible Variación Ilustrativa / Categoría',
      thVerified: 'Uso Muestra (cr)',
      thBilled: 'Facturado Muestra (cr)',
      thDeltaUsd: 'Posible Diferencia (USD)',
      thSeverity: 'Revisión',
      anomChartTitle: 'Uso Muestra vs Factura Ilustrativa (Mar–Jul 2026)',

      footerTrust: 'Núcleo Zero-Egress: 0 Remote Site Settings • 0 Named Credentials Salientes • 0 Callouts HTTP Salientes en Apex/LWC (Alcance AppExchange Security Review Pendiente).',
      footerDisclaimer: 'Simulador interactivo ilustrativo calibrado al tarifario público 2026 de Salesforce (USD 500 por 100,000 Flex Credits). Solo supuestos modelados — ejecución 100% local en navegador (CSP connect-src: none).',
      footerLegal: 'MeterWard — una división de Clock & Comet Studio LLC. Software independiente diseñado para Salesforce; no afiliado, patrocinado ni respaldado por Salesforce, Inc.',
      footerCtaTitle: 'Inspecciona la muestra sintética canónica o ejecuta el CLI MIT localmente (USD 0)',
      footerCtaSub: 'Escáner Node.js local de solo lectura con licencia MIT completa y conjunto de muestra versionado.',
      footerCtaBtn: 'Abrir Muestra Canónica y CLI',
      scanBadge: 'CLI MIT v2.5.1 • MUESTRA SINTÉTICA ILUSTRATIVA',
      scanModalTitle: 'Muestra Sintética Canónica y Escáner CLI (MIT)',
      scanModalIntro: 'Ejecuta el escáner MIT versionado localmente sobre tu repositorio SFDX (solo lectura, 0 callouts HTTP), o inspecciona y descarga el snapshot sintético canónico exacto (samples/shared-demo-snapshot.json) usado por sf-credit-leak-scanner.mjs --demo.',
      scanLinksLabel: 'Código Versionado y Licencia:',
      scanExpectedOutput: 'Salida esperada de --demo (paridad exacta con CLI): Riesgo 92/100 • USD 8,055/mes (1,611,000 cr/mes) • 6 hallazgos (3 P0 Críticos, 3 P1 Altos) • Carpeta vacía devuelve NO_DATA (0 hallazgos, USD null).',
      scanTabCli: 'CLI Node.js (sf-credit-leak-scanner.mjs)',
      scanTabApex: 'Apex Solo Lectura (Developer Console)',
      btnCopyCmd: 'Copiar Comandos',
      btnDownloadSampleJson: 'Descargar JSON Canónico',
      btnRunLiveDemo: 'Cargar Muestra Sintética Canónica (--demo)',
      btnCopyApex: 'Copiar Snippet Apex',
      trustChip1: '0 Remote Site Settings',
      trustChip2: '0 Named Credentials',
      trustChip3: '0 Callouts HTTP Salientes en Núcleo',
      trustChip4: 'CLI bajo Licencia MIT (LICENSE-MIT-CLI.txt)',
      disputeBadge: 'SALIDA DE SIMULACIÓN ILUSTRATIVA • SOLO SUPUESTOS MODELADOS',
      disputeModalTitle: 'Vista Previa Ilustrativa de Posibles Variaciones (Imprimible / PDF)',
      memoBadge: 'SALIDA DE SIMULACIÓN ILUSTRATIVA • MEMO CFO MODELADO',
      memoModalTitle: 'Memo CFO Ilustrativo de Sensibilidad (Imprimible / PDF)',
      btnPrintPdf: 'Imprimir / Guardar PDF'
    },
    en: {
      skipToMain: 'Skip to main content',
      trustBadge: 'Zero-Egress Core (0 Outbound HTTP Callouts in Apex/LWC; AppExchange Security Review Scope Pending)',
      rateCardLabel: '2026 List Rate Card (Illustrative):',
      rateCardDetails: 'USD 500 / 100k cr (USD 0.005) • 20 cr = USD 0.10 • Voice 30 cr = USD 0.15 • Sandbox 16 cr',
      brandSubtitle: 'Independent Agentforce & Data 360 FinOps Guardrails, Pre-Deploy CI/CD Diff & Billing Variance Analysis',
      ctaGuidedTour: '60s Executive Tour',
      ctaScannerBtn: 'Canonical Sample & CLI (MIT)',
      tab1Title: 'Bill-Shock & Runaway Loop',
      tab2Title: '3-Layer Circuit-Breaker Lab',
      tab3Title: 'CI/CD Credit-Diff & Sandbox',
      tab4Title: 'CFO Allocation & Variances',
      tab5Title: 'CFO ROI & vs. Competitors',
      roiTag: 'ROI',
      liveTag: 'MODEL',
      tourNext: 'Next Step ->',
      tourFinish: 'Finish Tour',
      tourStop: 'Exit Tour',
      valPill1Num: 'Guided Setup',
      valPill1: 'Prebuilt Subflow • Observe-Only Default • No MuleSoft',
      valPill2Num: 'Zero-Egress Core',
      valPill2: '0 Outbound HTTP Callouts in Apex/LWC (AppExchange Review Pending)',
      valPill3: 'Shared Production Pool Without Native Sandbox Sub-Quotas',
      valPill4Num: 'Illustrative Model',
      valPill4: 'Modeled Assumptions Only • Requires Live Org Benchmark',
      sfToastTitle: 'Simulated Native Salesforce Alert',
      sfToastMsg: 'Salesforce Bell Notification + Admin Email via Messaging.CustomNotification — Zero-Egress Core (0 outbound HTTP callouts in Apex/LWC; AppExchange Security Review scope pending)',
      sfToastDismissAria: 'Dismiss Salesforce alert',

      simOutputBadge: 'ILLUSTRATIVE SIMULATION OUTPUT',
      cfoIllustrativeNote: 'Modeled assumptions only — Estimated allocation CSV (validate schema & BillingPeriodEnd before ERP/FOCUS import) and illustrative potential billing variances requiring human contractual review.',

      archTitle: 'v2.5.1-rc1 Salesforce 2GP Architecture Highlights',
      archSub: 'Guided Setup + Prebuilt Subflow with Observe-Only defaults and Zero-Egress Core (0 Outbound HTTP Callouts in Apex/LWC; AppExchange Security Review Scope Pending).',
      arch1Title: 'Prebuilt Drag-and-Drop Subflow',
      arch1Desc: 'Drop directly into Flow Builder canvases for inline Layer 1 budget gating (Platform Cache timings are Modeled Scenario Assumptions requiring live org benchmarks).',
      arch2Title: 'Guided Setup + Post-Install Defaults',
      arch2Desc: 'Auto-seeds safe Observe-Only defaults and nightly retention scheduling on install; admins then map agent policies and budget thresholds via Guided Setup.',
      arch3Title: 'Native Bell & Email Alerts (Zero-Egress Core)',
      arch3Desc: 'Dispatches Salesforce Lightning Bell + Admin Email via FinOpsAlertDispatcher with 0 outbound HTTP callouts in Apex/LWC (AppExchange Security Review scope pending).',
      arch4Title: 'Scheduled 15-Min Watchdog Cadence',
      arch4Desc: 'Polls every 15 minutes for unwrapped agents (cron cadence, NOT guaranteed detection latency — bounded by upstream Digital Wallet / DLO telemetry lag).',

      roiHeading: 'CFO Sensitivity Model, Honest ROI Calculator & Competitive Benchmark',
      roiSubheading: 'Test both positive and negative ROI volumes honestly — including zero marginal cash savings on unused prepaid credits and overlap realization adjustments (excludes implementation effort).',
      roiExportMemo: 'Export Illustrative CFO Memo (PDF)',
      roiInputsTitle: 'Your Salesforce Org Profile',
      roiLblActions: 'Monthly Agentforce Actions (Prod)',
      roiLblSandbox: 'Sandbox QA Share (16 cr, Shared Pool)',
      roiLblVoice: 'Voice Action Share (30 cr vs 20 cr)',
      roiLblIncidents: 'Prevented Runaway Incidents / Year',
      roiInc0: '0 — Waste Cut Only',
      roiInc1: '1 Loop / yr (Modeled Stress Risk)',
      roiInc2: '2 Major Loops / yr (Stress Risk)',
      roiLblTier: 'MeterWard Plan Tier',
      roiTierStarter: 'Starter — USD 5,090 / yr',
      roiTierPro: 'Pro Suite — USD 15,000 / yr',
      roiTierSi1: 'SI Partner Entry (1 Client Org) — USD 6,600 / yr',
      roiTierSi: 'SI 5-Org Pod — USD 42,000 / yr',
      roiLblSpendBasis: 'Marginal Cash Spend Exposure (Direct Waste)',
      roiSpendMarginal: '100% Marginal Cash / Overage Spend',
      roiSpendPartial: '50% Marginal Cash / 50% Prepaid Pool',
      roiSpendPrepaid: '0% Marginal (Unused Prepaid Credits = USD 0 Savings)',
      roiLblIncMarginal: 'Explicit Incident Marginal Cash Exposure',
      roiIncMargAuto: 'Match Direct Spend Basis (0% if Prepaid Unused)',
      roiIncMarg100: '100% — Incident Explicitly Triggers Cash Overage',
      roiIncMarg50: '50% — Partial Cash Overage / Partial Prepaid Buffer',
      roiIncMarg0: '0% — Absorbed by Unused Prepaid Pool (USD 0 Cash)',
      roiLblWastePct: 'Modeled Operational Waste Cut',
      roiLblRealization: 'Overlap / Realization Factor',
      roiIncWasteToggle: 'Include Modeled Waste Savings',
      roiIncWasteSub: 'Toggle off to evaluate incident sensitivity separately',
      roiIncRiskToggle: 'Include Hypothetical Incident Sensitivity',
      roiIncRiskSub: 'Reported separately from cash payback with non-overlap scaling',
      roiKpiNetValue: 'Direct Cash Net Value',
      roiNetSub: 'Direct Cash Savings − License (Excl. Incidents)',
      roiKpiNetPct: 'Direct Cash ROI (%)',
      roiKpiPayback: 'Direct Cash Payback',
      roiKpiGross: 'Risk-Adjusted Sensitivity (Hypothetical)',
      roiBreakdownTitle: 'Transparent Modeled ROI Breakdown (Excludes Implementation Effort)',
      roiBreakdownSub: 'Separates Gross Benefit / License Ratio from Net Annual ROI and explicitly models prepaid unused credits and benefit overlap.',
      compTitle: 'Independent Competitive Benchmark (Honest Feature Comparison)',
      compSub: 'Transparent comparison of MeterWard 2GP vs. native Digital Wallet, MuleSoft Agent Fabric, and DIY internal scripts.',
      compColCap: 'FinOps Capability',
      compColDiy: 'DIY Flows / Scripts',

      simHeading: 'Bill-Shock & Runaway Loop Simulator (Modeled Scenario)',
      simSubheading: 'Compare under transparent assumptions how Salesforce Digital Wallet bills unguarded overages in arrears vs. a modeled MeterWard 2GP spend threshold (requires live org benchmark).',
      presetsLabel: 'Illustrative Presets:',
      presetCxi: 'CXI Stress Scenario (6.2M cr)',
      presetPrompt: 'Overnight Prompt Builder Loop',
      presetMidmarket: 'Mid-Market Fleet (6 Agents)',
      btnPlay: 'Play Simulation',
      btnPause: 'Pause',
      btnTriggerLoop: 'Trigger Runaway Loop',
      btnReset: 'Reset',
      simWindow: 'Operational Window (72h):',
      loopIdle: 'Normal Traffic',
      loopActive: 'RUNAWAY LOOP ACTIVE',
      simParamsTitle: 'Modeled Org Parameters',
      lblAgents: 'Active Agentforce Agents',
      lblActionsHr: 'Baseline Actions / Hour',
      lblVoiceMix: 'Voice Mix (30 cr vs 20 cr Std)',
      lblSandboxMix: 'Sandbox QA Load (16 cr, Shared Prod Pool)',
      lblPool: 'Monthly Prepaid Pool (Flex Credits)',
      lblHardCap: 'MeterWard Hard Spend Cap (72h)',
      lblInflight: 'In-Flight Batch Window (Overshoot Model)',
      optInflight0: '0 cr — Exact Threshold Cap (USD 0 overshoot)',
      optInflight2000: '2,000 cr — Modeled Async Batch (USD 10)',
      optInflight10000: '10,000 cr — High-Concurrency Lag (USD 50)',
      lblTrap10x: 'Unfiltered DML-to-AI Fan-Out Multiplier',
      lblTrap10xSub: 'Applies explicit 2.0x fan-out factor during runaway bursts when Flows/Triggers lack entry filters',
      unguardedEyebrow: 'ORG WITHOUT FINOPS GUARD',
      unguardedTitle: 'Passive Digital Wallet',
      guardedEyebrow: 'ORG WITH METERWARD FINOPS GUARD (2GP)',
      guardedTitle: 'Modeled Circuit-Breaker',
      kpiCreditsBurned: 'Flex Credits Burned',
      kpiTotalCost: 'Cumulative Cost',
      kpiOverage: 'Arrears Overage (No Hard Stop):',
      kpiSandboxBlind: 'Shared-Pool Sandbox Burn (16 cr):',
      kpiCreditsCapped: 'Flex Credits (Capped)',
      kpiGuardedCost: 'Modeled Protected Spend',
      kpiLiveSaved: 'Modeled Savings vs Bill-Shock:',
      zeroExtraCr: 'No Agentforce action calls in guardrail core (Modeled Assumption)',
      chartBurnTitle: 'Cumulative Burn-Rate Curve (USD & Flex Credits — 72 Hours)',
      chartBurnSub: 'Hover over the chart to inspect exact hourly burn and the modeled cutoff threshold marker.',
      legUnguarded: 'No FinOps Guard',
      legGuarded: 'With MeterWard Guard',
      legPool: 'Prepaid Pool',
      legCap: 'MeterWard Hard Cap',

      labHeading: '3-Layer Circuit-Breaker Modeling Lab (Modeled Scenario Assumptions)',
      labSubheading: 'Stress-test modeling only — NOT live org measurements. Compare modeled architectural cutoff boundaries across Digital Wallet, STDM, wrapped Flows/Apex, and the 15-minute Watchdog cron cadence (Requires Live Org Benchmark).',
      labScenCustom: 'Custom Flow / Invocable Storm',
      labScenNative: 'Unwrapped Native Bot Loop',
      labScenWatchdog: 'Unwrapped Agent (15m Watchdog Cadence)',
      labScenCascade: 'Bulk Data Loader + DML Fan-Out',
      labPolicyMode: 'Enforcement Mode',
      labModeArmed: 'Armed (Auto-Trip)',
      labModeObserve: 'Observe-Only (Alert)',
      labSpikeRate: 'Spike Intensity (Actions / sec)',
      labActionCost: 'Impacted Action Type',
      labTelemetryLag: 'Telemetry Latency (Digital Wallet Lag)',
      optLag15m: '15m (Cron Cadence / Local Telemetry — 900s)',
      optLag1h: '1h (Digital Wallet Lag — 3,600s)',
      optLag2h: '2h (Digital Wallet Lag — 7,200s)',
      optLag3h: '3h (Peak Digital Wallet Lag — 10,800s)',
      optStd: 'Agentforce Standard (20 cr = USD 0.10)',
      optVoice: 'Agentforce Voice (30 cr = USD 0.15)',
      optTrap: 'Unfiltered DML-to-AI Fan-Out (20 cr/action)',
      btnInjectSpike: 'Inject Traffic Spike',
      labBannerTitle: 'Ready to run stress model:',
      labBannerIdle: 'Click "Inject Traffic Spike" to compare modeled exposure across all 5 layers. All timings are Modeled Scenario Assumptions (Requires Live Org Benchmark); 15m Watchdog is cron polling cadence, NOT guaranteed detection latency.',
      labRaceTitle: 'Modeled Detection & Cutoff Boundaries — 5 Layers Compared',
      labScaleNote: 'Modeled Scenario Assumptions (Requires Live Org Benchmark)',
      laneDwTitle: 'Salesforce Digital Wallet (Native)',
      laneStdmTitle: 'Agentforce Observability / STDM (Native)',
      laneL1Title: 'MeterWard Layer 1 — SDK / Subflow Guardrail Wrapper',
      laneL1Badge: 'Modeled Inline (Benchmark Req.)',
      laneL2Title: 'MeterWard Layer 2 — Async Bot Kill-Switch + 15m Watchdog Cron',
      laneL2Badge: 'Async + 15m Cron (Lag Bound)',
      laneL3Title: 'MeterWard Layer 3 — Scheduled Reconciliation',
      laneL3Badge: 'Scheduled • Org Limits Apply',
      laneNoHardStop: 'NO HARD STOP',
      laneTelemetryOnly: 'TELEMETRY ONLY',
      laneDwDesc: 'Telemetry lag: multi-hour pipeline • Passive alerts only (50/80/100%) • Shared production pool without native Sandbox sub-quotas',
      laneStdmDesc: 'Modeled ~5 min refresh assumption • AI quality/RAG/latency traces • No hard spend cap',
      laneL1Desc: 'MeterWard_Budget_Check_Subflow / FinOpsGuardrailService.checkBudget() • Platform Cache (local.FinOpsGuard) • Modeled Scenario Assumption (Requires Live Org Benchmark)',
      laneL2Desc: 'FinOpsAnomalyWatchdogScheduler (15m cron polling cadence, NOT guaranteed detection latency) -> FinOps_Circuit_Trip__e -> AgentKillSwitchQueueable -> BotVersionActivation (InActive)',
      laneL3Desc: 'DigitalWalletTelemetryService • Usage query on TenantEnrichedUsageEvent__dll + reconciliation batch',
      pipeTitle: 'On-Platform 2GP Execution Pipeline (0 Outbound HTTP Callouts in Core)',
      pipeNode1: 'Cache.Org.get(\'local.FinOpsGuard\') — Modeled Scenario Assumption (Requires Live Org Benchmark)',
      pipeNode2: 'Async aggregation preventing UNABLE_TO_LOCK_ROW',
      pipeNode3: 'Decoupled trigger preventing MIXED_DML_OPERATION',
      pipeNode4: 'BotVersionActivationStatus.InActive (Async Queueable — Modeled Assumption, Requires Live Org Benchmark)',
      pipeNode5Title: 'FinOpsAlertDispatcher + Audit Log + Layer 3',
      honestyTitle: 'Technical Honesty Note (Modeled Assumptions & Telemetry Lag Limits):',
      honestyBody: 'Inline cutoff applies ONLY to Flows/Apex wrapped via MeterWard_Budget_Check_Subflow or checkBudget() (timings are Modeled Scenario Assumptions requiring live org benchmarks). For unwrapped agents, 15 minutes is the FinOpsAnomalyWatchdogScheduler cron polling cadence — NOT guaranteed detection latency; actual pre-action exposure is bounded by upstream Digital Wallet / DLO telemetry lag (e.g., 2h lag at 60 actions/s × 20 cr × USD 0.005 = USD 43,200 stress scenario, not a guaranteed cap). Zero-Egress Core (0 Outbound HTTP Callouts in Apex/LWC; AppExchange Security Review Scope Pending).',
      traceTitle: 'Modeled Execution Trace Log (Illustrative)',

      cicdHeading: 'Pre-Deploy CI/CD Credit-Diff & Sandbox Estimator',
      cicdSubheading: 'Pre-deploy static analysis for Flows, Triggers, and Apex before promotion. Sandboxes draw 16 Flex Credits/action from the shared production pool without native Sandbox sub-quotas in Digital Wallet.',
      pr418Chip: 'PR #418 (Unfiltered DML Fan-Out)',
      pr422Chip: 'PR #422 (Queueable Loop)',
      pr431Chip: 'PR #431 (Data 360 Idle)',
      pr439Chip: 'PR #439 (Guarded PASS)',
      prCustomChip: 'Custom PR What-If',
      prParamsTitle: 'Pull Request Parameters (Modeled What-If)',
      prInvocations: 'Estimated Monthly Invocations (Prod)',
      prSandboxRuns: 'Monthly Sandbox QA Runs (16 cr)',
      prActionType: 'Base Action Type in PR',
      prOptPrompt: 'Prompt / Eligible Simple Action (2 cr = USD 0.01)',
      prOptStd: 'Agentforce Standard Action (20 cr = USD 0.10)',
      prOptVoice: 'Agentforce Voice Turn (30 cr = USD 0.15)',
      prTrapToggle: 'Unfiltered DML-to-AI Fan-Out Risk',
      prTrapSub: 'Record-triggered automation invokes AI actions without ISCHANGED() / entry filter',
      prLoopToggle: 'Queueable / Flow Recursion Risk',
      prLoopSub: 'Unbounded re-enqueue or Flow loop calling Prompt Builder',
      prWrappedToggle: 'Wrapped with FinOpsGuardrailService',
      prWrappedSub: 'Includes checkBudget() (Modeled Assumption — Benchmark Required) + deterministic pre-filter',
      prKpiProd: 'Monthly Prod Spend (20/30 cr)',
      prKpiSandbox: 'Monthly Sandbox Spend (16 cr)',
      prKpiAnnual: 'Combined Annual Impact',
      prRateNote: '2026 List Rate Card (USD 0.005/cr)',
      prKpiSavings: 'Modeled Remediation Savings',
      prSavingsSub: 'Pre-filter + Guardrail Wrapper',
      prFindingsTitle: 'Static Analyzer Findings (cicd-credit-diff.mjs)',
      prDiffTitle: 'Exact Recommended Remediation (Diff)',
      prBotTitle: 'Automated GitHub / Gearset / Copado PR Comment Preview',
      btnCopyMd: 'Copy PR Markdown',

      cfoHeading: 'CFO Estimated Allocation, Contract Sensitivity & Variance Preview',
      cfoSubheading: 'Estimated cost-center allocation CSV (validate schema & BillingPeriodEnd before ERP/FOCUS import), contract sensitivity modeling, illustrative potential billing variances, and printable simulation previews.',
      btnExportCsv: 'Download Estimated Allocation CSV',
      btnExportDisputeCsv: 'Potential Variance CSV',
      btnPrintReport: 'Printable Variance Preview (PDF)',
      cfoKpiCr: 'Total Monthly Consumption (Model)',
      cfoKpiMo: 'Monthly Spend (List Rate Card)',
      cfoKpiYr: 'Projected Annual Run-Rate',
      cfoKpiOver: 'Departments Over Budget',
      cfoMatrixTitle: 'Editable Department Estimated Allocation Matrix (CSV — Validate Before ERP Import)',
      cfoMatrixSub: 'Edit Standard (20 cr), Voice (30 cr), Sandbox (16 cr) volumes or Budgets to recalculate modeled allocations and exports live.',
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
      optTitle: 'Live Salesforce Contract Sensitivity (4 Commercial Models)',
      optSub: 'Compare modeled annualized demand across Flex Credits PayGo, Profile/Seat Pricing, AELA, and MuleSoft Agent Fabric (illustrative rates).',
      optSeats: 'Active Agentforce Users / Seats',
      optDiscount: 'Order Form Volume Discount (%)',
      optSeatTier: 'Profile / Seat Pricing Tier',
      optSeat125: 'Employee Add-on (USD 125 / user / mo)',
      optSeat250: 'Hybrid Profile Tier (USD 250 / user / mo)',
      optSeat550: 'Agentforce 1 Edition (USD 550 / user / mo)',
      optAelaFloor: 'AELA Minimum Commitment',
      optAela250: 'Mid-Market AELA (USD 250,000 / yr)',
      optAela500: 'Enterprise AELA (USD 500,000 / yr)',
      anomTitle: 'Illustrative Potential Billing Variance Reviewer (Sample Scenario)',
      anomSub: 'Illustrative comparison of sample usage telemetry against invoice line items. Joint CXI/Agentforce usage is NOT proof of double-billing — requires contractual reconciliation and human review.',
      disputeRecoverable: 'Selected Potential Variance (Pending Review):',
      thSel: 'Sel',
      thPeriod: 'Period',
      thCategory: 'Illustrative Variance / Category',
      thVerified: 'Sample Usage (cr)',
      thBilled: 'Sample Billed (cr)',
      thDeltaUsd: 'Potential Variance (USD)',
      thSeverity: 'Review Flag',
      anomChartTitle: 'Sample Usage vs Illustrative Invoice (Mar–Jul 2026)',

      footerTrust: 'Zero-Egress Core: 0 Remote Site Settings • 0 Outbound Named Credentials • 0 Outbound HTTP Callouts in Apex/LWC (AppExchange Security Review Scope Pending).',
      footerDisclaimer: 'Illustrative interactive simulator calibrated to public 2026 Salesforce list pricing (USD 500 per 100,000 Flex Credits). Modeled assumptions only — runs 100% client-side (CSP connect-src: none).',
      footerLegal: 'MeterWard — a division of Clock & Comet Studio LLC. Independent software built for Salesforce; not affiliated with, sponsored by, or endorsed by Salesforce, Inc.',
      footerCtaTitle: 'Inspect the canonical synthetic sample or run the MIT CLI locally (USD 0)',
      footerCtaSub: 'Read-only local Node.js scanner with full MIT license and versioned sample dataset.',
      footerCtaBtn: 'Open Canonical Sample & CLI',
      scanBadge: 'MIT CLI v2.5.1 • SYNTHETIC ILLUSTRATIVE SAMPLE',
      scanModalTitle: 'Canonical Synthetic Sample & MIT Credit Leak Scanner',
      scanModalIntro: 'Run the versioned MIT scanner locally against your own SFDX repo (read-only, zero outbound HTTP calls), or inspect and download the exact canonical synthetic demo snapshot (samples/shared-demo-snapshot.json) used by sf-credit-leak-scanner.mjs --demo.',
      scanLinksLabel: 'Versioned Source & License:',
      scanExpectedOutput: 'Expected --demo output (exact CLI parity): Risk Score 92/100 • USD 8,055/mo (1,611,000 cr/mo) • 6 findings (3 P0 Critical, 3 P1 High) • Empty dir returns NO_DATA (0 findings, null USD).',
      scanTabCli: 'Node.js CLI (sf-credit-leak-scanner.mjs)',
      scanTabApex: 'Apex Read-Only (Developer Console)',
      btnCopyCmd: 'Copy Commands',
      btnDownloadSampleJson: 'Download Canonical JSON',
      btnRunLiveDemo: 'Load Canonical Synthetic Sample (--demo)',
      btnCopyApex: 'Copy Apex Snippet',
      trustChip1: '0 Remote Site Settings',
      trustChip2: '0 Named Credentials',
      trustChip3: '0 Outbound HTTP Callouts in Core',
      trustChip4: 'MIT Licensed CLI (LICENSE-MIT-CLI.txt)',
      disputeBadge: 'ILLUSTRATIVE SIMULATION OUTPUT • MODELED ASSUMPTIONS ONLY',
      disputeModalTitle: 'Illustrative Potential Billing Variance Preview (Printable / PDF)',
      memoBadge: 'ILLUSTRATIVE SIMULATION OUTPUT • MODELED CFO MEMO',
      memoModalTitle: 'Illustrative CFO Sensitivity Memo (Printable / PDF)',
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
    const neg = val < 0;
    const abs = Math.abs(val);
    const d = typeof decimals === 'number' ? decimals : (abs < 100 && abs > 0 ? 2 : 0);
    return (neg ? '-USD ' : 'USD ') + abs.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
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

  function openModal(id, triggerEl) {
    const overlay = document.getElementById(id);
    if (!overlay) return;
    hideSfAlertToast();
    state.lastFocusEl = (triggerEl && typeof triggerEl.focus === 'function')
      ? triggerEl
      : (document.activeElement && document.activeElement !== document.body ? document.activeElement : null);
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
    const inFlightEl = document.getElementById('sim-inflight');
    return {
      agents: Number(document.getElementById('sim-agents').value),
      actionsHr: Number(document.getElementById('sim-actions').value),
      voicePct: Number(document.getElementById('sim-voice').value),
      sandboxPct: Number(document.getElementById('sim-sandbox').value),
      poolCredits: Number(document.getElementById('sim-pool').value),
      hardCapUsd: Number(document.getElementById('sim-cap').value),
      inFlightCredits: inFlightEl ? Number(inFlightEl.value) : 0,
      trap10x: document.getElementById('sim-trap10x').checked,
      fanOutMultiplier: document.getElementById('sim-trap10x').checked ? 2.0 : 1.0,
      loopMultiplier: (SIM_PRESETS[sim.preset] && SIM_PRESETS[sim.preset].loopMultiplier) || 9.15,
      autoLoopHour: (SIM_PRESETS[sim.preset] && SIM_PRESETS[sim.preset].autoLoopHour) || 14
    };
  }

  function syncSimReadouts() {
    const p = getSimParams();
    const isEn = state.lang === 'en';
    document.getElementById('sim-agents-val').textContent = String(p.agents);
    document.getElementById('sim-actions-val').textContent = fmtInt(p.actionsHr) + ' /h';
    document.getElementById('sim-voice-val').textContent = p.voicePct + '%';
    document.getElementById('sim-sandbox-val').textContent = p.sandboxPct + '%';
    const poolCompact = p.poolCredits >= 1000000
      ? (p.poolCredits / 1000000).toFixed(p.poolCredits % 1000000 === 0 ? 0 : 2) + 'M cr'
      : Math.round(p.poolCredits / 1000) + 'k cr';
    document.getElementById('sim-pool-val').textContent = poolCompact + ' (' + fmtUsd(p.poolCredits * RATE.USD_PER_CREDIT, 0) + ')';
    document.getElementById('sim-cap-val').textContent = fmtUsd(p.hardCapUsd, 0);

    const formulaEl = document.getElementById('sim-formula-box');
    if (formulaEl) {
      const avgProdCr = (1 - p.voicePct / 100) * RATE.CREDITS_STANDARD + (p.voicePct / 100) * RATE.CREDITS_VOICE;
      const capCr = Math.round(p.hardCapUsd / RATE.USD_PER_CREDIT);
      const inFlightUsd = p.inFlightCredits * RATE.USD_PER_CREDIT;
      formulaEl.textContent = isEn
        ? 'Formula: hourlyProdCr = baseActions × ' + avgProdCr.toFixed(1) + ' cr × (1 + (' + p.loopMultiplier.toFixed(2) + ' - 1) × ramp) × fanOut(' + p.fanOutMultiplier.toFixed(1) + 'x) | Modeled Cap = ' + fmtInt(capCr) + ' cr (' + fmtUsd(p.hardCapUsd, 0) + ') + In-Flight (' + fmtInt(p.inFlightCredits) + ' cr = ' + fmtUsd(inFlightUsd, 0) + ')'
        : 'Fórmula: crProdHora = accionesBase × ' + avgProdCr.toFixed(1) + ' cr × (1 + (' + p.loopMultiplier.toFixed(2) + ' - 1) × rampa) × fanOut(' + p.fanOutMultiplier.toFixed(1) + 'x) | Tope Modelado = ' + fmtInt(capCr) + ' cr (' + fmtUsd(p.hardCapUsd, 0) + ') + En Vuelo (' + fmtInt(p.inFlightCredits) + ' cr = ' + fmtUsd(inFlightUsd, 0) + ')';
    }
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

    // Runaway loop & explicit Unfiltered DML-to-AI Fan-Out Multiplier (no opaque fudge constant)
    let loopFactor = 1.0;
    if (sim.loopTriggeredAt !== null && sim.hour >= sim.loopTriggeredAt) {
      const hoursInLoop = sim.hour - sim.loopTriggeredAt;
      const ramp = Math.min(1, (hoursInLoop + 1) / 3);
      loopFactor = (1 + (p.loopMultiplier - 1) * ramp) * p.fanOutMultiplier;
    }

    const hourlyProdCredits = baseProdActions * avgProdCr * loopFactor;
    const totalHourlyUnCredits = hourlyProdCredits + hourlySbxCredits;

    // Unguarded org burns everything relentlessly (Digital Wallet has NO hard stop)
    sim.unCredits += totalHourlyUnCredits;
    sim.sbxCredits += hourlySbxCredits;

    // MeterWard Guarded Org: stops cleanly at exact threshold + user-configured in-flight batch window (default 0 cr)
    const hardCapCredits = p.hardCapUsd / RATE.USD_PER_CREDIT;
    const configuredInFlight = Math.min(totalHourlyUnCredits, p.inFlightCredits);
    let justTripped = false;
    if (sim.trippedAt === null) {
      if (sim.gdCredits + totalHourlyUnCredits >= hardCapCredits) {
        sim.gdCredits = Math.min(sim.unCredits, hardCapCredits + configuredInFlight);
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
      const inFlightNoteEn = p.inFlightCredits > 0
        ? ' (+ ' + fmtInt(p.inFlightCredits) + ' cr configured in-flight window)'
        : ' (exact threshold cap; 0 cr overshoot)';
      const inFlightNoteEs = p.inFlightCredits > 0
        ? ' (+ ' + fmtInt(p.inFlightCredits) + ' cr ventana en vuelo configurada)'
        : ' (tope exacto en umbral; 0 cr de exceso)';
      gdStatus.textContent = state.lang === 'en' ? 'CIRCUIT TRIPPED (MODELED)' : 'CIRCUITO DISPARADO (MODELO)';
      gdStatus.className = 'status-pill success';
      gdLog.textContent = state.lang === 'en'
        ? '[T+' + String(sim.trippedAt).padStart(2, '0') + 'h] Modeled Layer 1 checkBudget() threshold reached at ' + fmtUsd(p.hardCapUsd, 0) + inFlightNoteEn + ' -> FinOps_Circuit_Trip__e -> BotVersionActivationStatus.InActive. Timings are Modeled Scenario Assumptions (Requires Live Org Benchmark).'
        : '[T+' + String(sim.trippedAt).padStart(2, '0') + 'h] Umbral Capa 1 checkBudget() alcanzado en ' + fmtUsd(p.hardCapUsd, 0) + inFlightNoteEs + ' -> FinOps_Circuit_Trip__e -> BotVersionActivationStatus.InActive. Los tiempos son Supuestos de Escenario Modelados (Requiere Benchmark en Org Real).';
    } else if (gdUsd >= p.hardCapUsd * 0.8) {
      gdStatus.textContent = state.lang === 'en' ? 'NEAR HARD CAP' : 'CERCA DEL TOPE';
      gdStatus.className = 'status-pill amber';
      gdLog.textContent = state.lang === 'en'
        ? '[T+' + hh + 'h] Approaching modeled MeterWard cap (' + fmtUsd(p.hardCapUsd, 0) + '). Platform Cache local.FinOpsGuard armed (Modeled Scenario Assumption — Requires Live Org Benchmark).'
        : '[T+' + hh + 'h] Aproximándose al tope modelado MeterWard (' + fmtUsd(p.hardCapUsd, 0) + '). Platform Cache local.FinOpsGuard armado (Supuesto de Escenario Modelado — Requiere Benchmark en Org Real).';
    } else {
      gdStatus.textContent = state.lang === 'en' ? 'PROTECTED (MODELED)' : 'PROTEGIDO (MODELO)';
      gdStatus.className = 'status-pill success';
      gdLog.textContent = state.lang === 'en'
        ? '[T+' + hh + 'h] FinOpsGuardrailService armed in Platform Cache (local.FinOpsGuard). No Agentforce action calls in guardrail core; timings require live org benchmark.'
        : '[T+' + hh + 'h] FinOpsGuardrailService activo en Platform Cache (local.FinOpsGuard). Sin invocaciones Agentforce en núcleo guardrail; tiempos requieren benchmark en org real.';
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
     MODULE 2: 3-LAYER CIRCUIT-BREAKER MODELING LAB (MODELED ASSUMPTIONS)
     ========================================================================== */
  const LAB_SCENARIOS = {
    custom: {
      rate: 85,
      actionType: 'standard',
      l1Applicable: true,
      isWatchdog: false,
      defaultLagSec: 7200,
      l1ModeledMs: 32,
      l2ModeledMs: 1750,
      stdmSec: 300,
      dwSec: 7200
    },
    native: {
      rate: 45,
      actionType: 'voice',
      l1Applicable: false, // Unwrapped native bot cannot use inline Layer 1 wrapper
      isWatchdog: false,
      defaultLagSec: 10800,
      l1ModeledMs: null,
      l2ModeledMs: 2200,
      stdmSec: 300,
      dwSec: 10800
    },
    watchdog: {
      rate: 60,
      actionType: 'standard',
      l1Applicable: false, // Unwrapped agent -> 15m cron polling cadence bounded by upstream telemetry lag
      isWatchdog: true,
      defaultLagSec: 7200, // 2h Digital Wallet lag stress scenario (60/s x 20 cr x USD 0.005 = USD 43,200)
      l1ModeledMs: null,
      watchdogCronSec: 900,
      l2ModeledMs: null,
      stdmSec: 300,
      dwSec: 10800
    },
    cascade: {
      rate: 140,
      actionType: 'trap10x',
      l1Applicable: true,
      isWatchdog: false,
      defaultLagSec: 10800,
      l1ModeledMs: 41,
      l2ModeledMs: 1950,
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
    return RATE.CREDITS_STANDARD;
  }

  function getLabTelemetryLagSec() {
    const el = document.getElementById('lab-telemetry-lag');
    return el ? Number(el.value) : 7200;
  }

  function formatLagLabel(sec) {
    if (sec < 3600) return Math.round(sec / 60) + 'm';
    const hrs = sec / 3600;
    return (Number.isInteger(hrs) ? String(hrs) : hrs.toFixed(1)) + 'h';
  }

  function buildLabPayload() {
    const cfg = LAB_SCENARIOS[lab.scenario];
    const mode = lab.mode;
    const rate = Number(document.getElementById('lab-rate').value);
    const crPerAction = getLabActionCredits();
    const crPerSec = rate * crPerAction;
    const telemetryLagSec = getLabTelemetryLagSec();
    const dwSec = Math.max(cfg.dwSec, telemetryLagSec);

    const l1LeakedCr = cfg.l1Applicable ? Math.round((cfg.l1ModeledMs / 1000) * crPerSec) : null;
    const l2LeakedCr = cfg.isWatchdog
      ? Math.round(telemetryLagSec * crPerSec)
      : Math.round((cfg.l2ModeledMs / 1000) * crPerSec);
    const stdmLeakedCr = Math.round(cfg.stdmSec * crPerSec);
    const dwLeakedCr = Math.round(dwSec * crPerSec);

    return {
      isWatchdog: Boolean(cfg.isWatchdog),
      mode: mode,
      rate: rate,
      crPerAction: crPerAction,
      crPerSec: crPerSec,
      telemetryLagSec: telemetryLagSec,
      l1Applicable: cfg.l1Applicable,
      l1ModeledMs: cfg.l1ModeledMs,
      l2ModeledMs: cfg.l2ModeledMs,
      stdmLeakedCr: stdmLeakedCr,
      dwSec: dwSec,
      l1LeakedCr: l1LeakedCr,
      l2LeakedCr: l2LeakedCr,
      dwLeakedCr: dwLeakedCr
    };
  }

  function recomputeLabIfActive() {
    if (lab.completedData) {
      lab.completedData = buildLabPayload();
      renderLabCompletedState(lab.completedData, false);
    } else if (lab.timers.length === 0) {
      resetLab();
    }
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
      lab.completedData = buildLabPayload();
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
    const lagSec = getLabTelemetryLagSec();
    const lagLabel = formatLagLabel(lagSec);
    const rate = Number(document.getElementById('lab-rate')?.value || 60);
    const crPerAction = getLabActionCredits();
    const stressExposureUsd = rate * crPerAction * lagSec * RATE.USD_PER_CREDIT;

    document.getElementById('lab-clock').textContent = 'T+0 ms';
    const banner = document.getElementById('lab-summary-banner');
    banner.className = isObserve ? 'callout callout-amber' : 'callout callout-info';
    if (isWatchdog) {
      banner.innerHTML = isEn
        ? '<strong>Unwrapped Agent — 15m Watchdog Cron Cadence (' + (isObserve ? 'Observe-Only' : 'Armed') + '):</strong> <span><strong>15 minutes is the cron polling cadence, NOT guaranteed detection latency.</strong> At selected <strong>' + lagLabel + ' telemetry lag</strong> (' + rate + ' actions/s &times; ' + crPerAction + ' cr &times; USD 0.005 = ' + fmtUsd(rate * crPerAction * RATE.USD_PER_CREDIT, 2) + '/s), modeled pre-action exposure is <strong>' + fmtUsd(stressExposureUsd, 0) + '</strong> (stress scenario, NOT a guaranteed cap). Click "Inject Traffic Spike" to run the model.</span>'
        : '<strong>Agente Sin Wrapper — Cadencia Cron Watchdog 15m (' + (isObserve ? 'Observe-Only' : 'Armado') + '):</strong> <span><strong>15 minutos es la cadencia cron de sondeo, NO latencia garantizada de detección.</strong> Con <strong>rezago de telemetría ' + lagLabel + '</strong> (' + rate + ' acciones/s &times; ' + crPerAction + ' cr &times; USD 0.005 = ' + fmtUsd(rate * crPerAction * RATE.USD_PER_CREDIT, 2) + '/s), la exposición previa a actuar es <strong>' + fmtUsd(stressExposureUsd, 0) + '</strong> (escenario de estrés, NO tope garantizado). Pulsa "Inyectar Pico de Tráfico" para ejecutar el modelo.</span>';
    } else {
      banner.innerHTML = '<strong>' + escapeHtml(t('labBannerTitle')) + '</strong> <span>' + escapeHtml(t('labBannerIdle')) + '</span>';
    }

    ['dw', 'stdm', 'l1', 'l2', 'l3'].forEach(function (k) {
      document.getElementById('lane-' + k + '-bar').style.width = '0%';
      document.getElementById('lane-' + k + '-state').textContent = isEn ? 'Standby' : 'En espera';
      document.getElementById('lane-' + k + '-leaked').textContent = k === 'l3' ? (isEn ? 'Org limits apply' : 'Aplican límites org') : '0 cr';
      document.getElementById('lane-' + k + '-usd').textContent = 'USD 0.00';
    });

    for (let i = 1; i <= 5; i++) {
      document.getElementById('pipe-node-' + i).classList.remove('active');
    }

    document.getElementById('lab-trace-log').innerHTML =
      '<div class="trace-line muted">[' + (isEn ? 'READY' : 'LISTO') + '] ' +
      (isWatchdog
        ? (isEn ? 'Watchdog stress model ready (15m cron cadence; selected telemetry lag ' + lagLabel + ' -> ' + fmtUsd(stressExposureUsd, 0) + ' pre-action exposure). Modeled Scenario Assumption — Requires Live Org Benchmark.' : 'Modelo de estrés Watchdog listo (cadencia cron 15m; rezago de telemetría ' + lagLabel + ' -> ' + fmtUsd(stressExposureUsd, 0) + ' exposición previa). Supuesto de Escenario Modelado — Requiere Benchmark en Org Real.')
        : (isEn ? 'Waiting for stress scenario injection (All timings are Modeled Scenario Assumptions requiring live org benchmark)...' : 'Esperando inyección de escenario de estrés (Todos los tiempos son Supuestos Modelados que requieren benchmark en org real)...')) +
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
    const lagLabel = formatLagLabel(d.telemetryLagSec);
    if (d.isWatchdog) {
      showSfAlertToast({
        variant: isObserve ? 'observe' : 'armed',
        badgeEn: isObserve ? 'WATCHDOG 15M CRON • OBSERVE-ONLY' : 'WATCHDOG 15M CRON • MODELED TRIP',
        badgeEs: isObserve ? 'CRON WATCHDOG 15M • OBSERVE-ONLY' : 'CRON WATCHDOG 15M • CORTE MODELADO',
        metaEn: isObserve
          ? 'FinOpsAnomalyWatchdogScheduler • Telemetry lag ' + lagLabel + ' (15m cron cadence) • Alert only (Bot Active)'
          : 'FinOpsAnomalyWatchdogScheduler -> Layer 2 InActive after ' + lagLabel + ' telemetry lag (Modeled Stress Scenario)',
        metaEs: isObserve
          ? 'FinOpsAnomalyWatchdogScheduler • Rezago telemetría ' + lagLabel + ' (cadencia cron 15m) • Solo alerta (Bot Activo)'
          : 'FinOpsAnomalyWatchdogScheduler -> Capa 2 InActive tras rezago ' + lagLabel + ' (Escenario de Estrés Modelado)'
      });
    } else {
      showSfAlertToast({
        variant: isObserve ? 'observe' : 'safe',
        badgeEn: isObserve ? 'OBSERVE-ONLY ALERT (MODELED)' : 'MODELED CIRCUIT TRIP',
        badgeEs: isObserve ? 'ALERTA OBSERVE-ONLY (MODELO)' : 'CORTE DE CIRCUITO MODELADO',
        metaEn: isObserve
          ? 'FinOpsAlertDispatcher • Threshold crossed • Logged to FinOps_Audit_Log__c (Bot left Active)'
          : 'FinOpsAlertDispatcher • Modeled Layer 1/2 assumption (Requires Live Org Benchmark)',
        metaEs: isObserve
          ? 'FinOpsAlertDispatcher • Umbral superado • Registrado en FinOps_Audit_Log__c (Bot sigue Activo)'
          : 'FinOpsAlertDispatcher • Supuesto modelado Capa 1/2 (Requiere Benchmark en Org Real)'
      });
    }
  }

  function renderLabCompletedState(d, popToast) {
    const isEn = state.lang === 'en';
    const isObserve = d.mode === 'observe';
    const dwLabel = formatLagLabel(d.dwSec);
    const lagLabel = formatLagLabel(d.telemetryLagSec);
    const exposureUsd = d.l2LeakedCr * RATE.USD_PER_CREDIT;
    document.getElementById('lab-clock').textContent = 'T+' + dwLabel + ' (Model)';

    if (d.isWatchdog) {
      document.getElementById('lane-l1-bar').style.width = '12%';
      document.getElementById('lane-l1-state').textContent = isEn
        ? 'Not Wrapped (Flow omitted checkBudget() -> Watchdog depends on telemetry lag)'
        : 'Sin Wrapper (Flow omitió checkBudget() -> Watchdog depende del rezago de telemetría)';
      document.getElementById('lane-l1-leaked').textContent = isEn ? 'Unwrapped' : 'Sin Wrapper';
      document.getElementById('lane-l1-usd').textContent = isEn ? 'No inline cap' : 'Sin corte inline';

      document.getElementById('lane-l2-bar').style.width = isObserve ? '72%' : '90%';
      document.getElementById('lane-l2-state').textContent = isObserve
        ? (isEn ? 'WATCHDOG ALERT after ' + lagLabel + ' lag (15m cron; Observe-Only — Bot Active)' : 'ALERTA WATCHDOG tras rezago ' + lagLabel + ' (cron 15m; Observe-Only — Bot Activo)')
        : (isEn ? 'WATCHDOG TRIP after ' + lagLabel + ' telemetry lag (15m cron — stress scenario, not guaranteed cap)' : 'CORTE WATCHDOG tras rezago ' + lagLabel + ' (cron 15m — escenario de estrés, no tope garantizado)');
      document.getElementById('lane-l2-leaked').textContent = fmtInt(d.l2LeakedCr) + ' cr';
      document.getElementById('lane-l2-usd').textContent = fmtUsd(exposureUsd, 0);
    } else {
      if (d.l1Applicable) {
        document.getElementById('lane-l1-bar').style.width = isObserve ? '58%' : '100%';
        document.getElementById('lane-l1-state').textContent = isObserve
          ? (isEn ? 'OBSERVED — Modeled Inline Assumption (Requires Live Org Benchmark; Bot Active)' : 'OBSERVADO — Supuesto Inline Modelado (Req. Benchmark en Org Real; Bot Activo)')
          : (isEn ? 'MODELED INLINE GATE (Assumed ' + d.l1ModeledMs + ' ms — Requires Live Org Benchmark)' : 'CORTE INLINE MODELADO (Supuesto ' + d.l1ModeledMs + ' ms — Req. Benchmark en Org Real)');
        document.getElementById('lane-l1-leaked').textContent = fmtInt(d.l1LeakedCr) + ' cr';
        document.getElementById('lane-l1-usd').textContent = fmtUsd(d.l1LeakedCr * RATE.USD_PER_CREDIT, 2);
      } else {
        document.getElementById('lane-l1-bar').style.width = '18%';
        document.getElementById('lane-l1-state').textContent = isEn ? 'N/A (Native bot unwrapped -> Async Layer 2)' : 'N/A (Bot nativo sin wrapper -> Capa 2 Asíncrona)';
        document.getElementById('lane-l1-leaked').textContent = isEn ? 'Fallback L2' : 'Respaldo C2';
        document.getElementById('lane-l1-usd').textContent = isEn ? 'No inline cap' : 'Sin corte inline';
      }
      document.getElementById('lane-l2-bar').style.width = isObserve ? '65%' : '100%';
      document.getElementById('lane-l2-state').textContent = isObserve
        ? (isEn ? 'ALERT ONLY — Modeled Async Assumption (' + (d.l2ModeledMs / 1000).toFixed(2) + 's; Benchmark Req.)' : 'SOLO ALERTA — Supuesto Async Modelado (' + (d.l2ModeledMs / 1000).toFixed(2) + 's; Req. Benchmark)')
        : (isEn ? 'MODELED ASYNC BOT INACTIVE (Assumed ' + (d.l2ModeledMs / 1000).toFixed(2) + 's — Requires Live Org Benchmark)' : 'BOT INACTIVO ASYNC MODELADO (Supuesto ' + (d.l2ModeledMs / 1000).toFixed(2) + 's — Req. Benchmark)');
      document.getElementById('lane-l2-leaked').textContent = fmtInt(d.l2LeakedCr) + ' cr';
      document.getElementById('lane-l2-usd').textContent = fmtUsd(d.l2LeakedCr * RATE.USD_PER_CREDIT, 2);
    }

    document.getElementById('lane-stdm-bar').style.width = '78%';
    document.getElementById('lane-stdm-leaked').textContent = fmtInt(d.stdmLeakedCr) + ' cr';
    document.getElementById('lane-stdm-usd').textContent = fmtUsd(d.stdmLeakedCr * RATE.USD_PER_CREDIT, 0);
    document.getElementById('lane-stdm-state').textContent = isEn ? 'Modeled ~5m refresh (NO STOP)' : 'Supuesto refresco ~5m (SIN FRENO)';

    document.getElementById('lane-dw-bar').style.width = '100%';
    document.getElementById('lane-dw-leaked').textContent = fmtInt(d.dwLeakedCr) + ' cr';
    document.getElementById('lane-dw-usd').textContent = fmtUsd(d.dwLeakedCr * RATE.USD_PER_CREDIT, 0);
    document.getElementById('lane-dw-state').textContent = (isEn ? 'Passive Alert @ ' : 'Alerta Pasiva a ') + dwLabel + ' (' + (isEn ? 'NO HARD STOP' : 'SIN TOPE DURO') + ')';

    document.getElementById('lane-l3-bar').style.width = '100%';
    document.getElementById('lane-l3-state').textContent = isEn ? 'Scheduled Reconciliation (Org limits apply)' : 'Conciliación Programada (Aplican límites org)';
    document.getElementById('lane-l3-leaked').textContent = isEn ? 'Org limits apply' : 'Aplican límites org';
    document.getElementById('lane-l3-usd').textContent = 'USD 0.00';

    const bestMwCr = d.l1Applicable ? d.l1LeakedCr : d.l2LeakedCr;
    const preventedUsd = Math.max(0, (d.dwLeakedCr - bestMwCr) * RATE.USD_PER_CREDIT);
    const banner = document.getElementById('lab-summary-banner');

    if (d.isWatchdog) {
      const rateFormula = d.rate + ' actions/s &times; ' + d.crPerAction + ' cr &times; USD 0.005 = ' + fmtUsd(d.crPerSec * RATE.USD_PER_CREDIT, 2) + '/s';
      if (isObserve) {
        banner.className = 'callout callout-amber';
        banner.innerHTML = isEn
          ? '<strong>Unwrapped Agent Stress Scenario (Observe-Only):</strong> 15m is the Watchdog cron polling cadence, NOT guaranteed detection latency. At <strong>' + lagLabel + ' telemetry lag</strong> (' + rateFormula + '), pre-action exposure reaches <strong>' + fmtUsd(exposureUsd, 0) + '</strong> (' + fmtInt(d.l2LeakedCr) + ' cr) while the bot remains Active (stress scenario, not guaranteed cap).'
          : '<strong>Escenario de Estrés Agente Sin Wrapper (Observe-Only):</strong> 15m es la cadencia cron del Watchdog, NO latencia garantizada. Con <strong>rezago de telemetría ' + lagLabel + '</strong> (' + rateFormula + '), la exposición previa alcanza <strong>' + fmtUsd(exposureUsd, 0) + '</strong> (' + fmtInt(d.l2LeakedCr) + ' cr) con el bot Activo (escenario de estrés, no tope garantizado).';
      } else {
        banner.className = 'callout callout-amber';
        banner.innerHTML = isEn
          ? '<strong>Unwrapped Agent Stress Scenario (15m Watchdog Cron — Armed):</strong> 15m is the polling cadence, NOT guaranteed detection latency. At <strong>' + lagLabel + ' Digital Wallet telemetry lag</strong> (' + rateFormula + '), modeled pre-action exposure is <strong>' + fmtUsd(exposureUsd, 0) + '</strong> (' + fmtInt(d.l2LeakedCr) + ' cr) before Watchdog trips Layer 2 — stress scenario, NOT a guaranteed cap (Requires Live Org Benchmark).'
          : '<strong>Escenario de Estrés Agente Sin Wrapper (Cron Watchdog 15m — Armado):</strong> 15m es la cadencia de sondeo, NO latencia garantizada. Con <strong>rezago Digital Wallet de ' + lagLabel + '</strong> (' + rateFormula + '), la exposición previa modelada es <strong>' + fmtUsd(exposureUsd, 0) + '</strong> (' + fmtInt(d.l2LeakedCr) + ' cr) antes del disparo Capa 2 — escenario de estrés, NO tope garantizado (Requiere Benchmark en Org Real).';
      }
    } else if (isObserve) {
      banner.className = 'callout callout-amber';
      banner.innerHTML = isEn
        ? '<strong>Modeled Observe-Only Scenario:</strong> Threshold breach logged &amp; native Salesforce Bell + Admin Email simulated (0 outbound HTTP callouts in core) with bot left Active. All timings are Modeled Scenario Assumptions (Requires Live Org Benchmark).'
        : '<strong>Escenario Observe-Only Modelado:</strong> Incumplimiento registrado y Campana Salesforce + Correo Admin simulados (0 callouts HTTP salientes en núcleo) dejando el bot Activo. Todos los tiempos son Supuestos de Escenario Modelados (Requiere Benchmark en Org Real).';
    } else {
      banner.className = 'callout callout-success';
      banner.innerHTML = isEn
        ? '<strong>Modeled Cutoff Scenario (Requires Live Org Benchmark):</strong> Under modeled assumptions, avoided ' + fmtUsd(preventedUsd, 0) + ' vs passive ' + dwLabel + ' Digital Wallet window (no Agentforce action calls in guardrail core; Apex/Platform Cache org limits apply).'
        : '<strong>Escenario de Corte Modelado (Requiere Benchmark en Org Real):</strong> Bajo supuestos modelados, evitó ' + fmtUsd(preventedUsd, 0) + ' frente a la ventana pasiva de ' + dwLabel + ' de Digital Wallet (sin llamadas Agentforce en el núcleo guardrail; aplican límites org de Apex/Cache).';
    }

    if (popToast) {
      triggerLabAlertToast(d);
    }
  }

  function injectLabSpike() {
    resetLab();
    const completedPayload = buildLabPayload();
    const isObserve = completedPayload.mode === 'observe';
    const lagLabel = formatLagLabel(completedPayload.telemetryLagSec);
    const dwLabel = formatLagLabel(completedPayload.dwSec);
    const logEl = document.getElementById('lab-trace-log');
    logEl.innerHTML = '';

    const steps = completedPayload.isWatchdog ? [
      {
        delay: 50,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('lab-clock').textContent = 'T+0 ms';
          appendLabTrace('crit', isEn
            ? '[STRESS MODEL T+0] UNWRAPPED AGENT BURST: ' + completedPayload.rate + ' actions/s x ' + completedPayload.crPerAction + ' cr = ' + fmtInt(completedPayload.crPerSec) + ' cr/s (' + fmtUsd(completedPayload.crPerSec * RATE.USD_PER_CREDIT, 2) + '/s) — Flow omitted Layer 1 checkBudget()!'
            : '[MODELO ESTRÉS T+0] PICO EN AGENTE SIN WRAPPER: ' + completedPayload.rate + ' acciones/s × ' + completedPayload.crPerAction + ' cr = ' + fmtInt(completedPayload.crPerSec) + ' cr/s (' + fmtUsd(completedPayload.crPerSec * RATE.USD_PER_CREDIT, 2) + '/s) — ¡El Flow omitió Capa 1 checkBudget()!');
          document.getElementById('lane-dw-state').textContent = isEn ? 'Pipeline lag (' + dwLabel + ')...' : 'Rezago pipeline (' + dwLabel + ')...';
          document.getElementById('lane-stdm-state').textContent = isEn ? 'Modeled ~5m refresh...' : 'Supuesto refresco ~5m...';
        }
      },
      {
        delay: 380,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('lane-l1-bar').style.width = '12%';
          document.getElementById('lane-l1-state').textContent = isEn
            ? 'Not Wrapped (Flow omitted checkBudget() -> Watchdog depends on telemetry lag)'
            : 'Sin Wrapper (Flow omitió checkBudget() -> Watchdog depende del rezago)';
          document.getElementById('lane-l1-leaked').textContent = isEn ? 'Unwrapped' : 'Sin Wrapper';
          document.getElementById('lane-l1-usd').textContent = isEn ? 'No inline cap' : 'Sin corte inline';
          appendLabTrace('warn', isEn
            ? '[MODELED] LAYER 1 BYPASSED: Flow lacks MeterWard_Budget_Check_Subflow. Note: 15m Watchdog is cron polling cadence ONLY, NOT guaranteed detection latency.'
            : '[MODELADO] CAPA 1 OMITIDA: El Flow carece de MeterWard_Budget_Check_Subflow. Nota: Watchdog 15m es SOLO cadencia cron, NO latencia garantizada.');
        }
      },
      {
        delay: 900,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('lab-clock').textContent = 'T+5m (Model)';
          document.getElementById('lane-stdm-bar').style.width = '78%';
          document.getElementById('lane-stdm-state').textContent = isEn ? 'Modeled ~5m refresh (NO STOP)' : 'Supuesto refresco ~5m (SIN FRENO)';
          document.getElementById('lane-stdm-leaked').textContent = fmtInt(completedPayload.stdmLeakedCr) + ' cr';
          document.getElementById('lane-stdm-usd').textContent = fmtUsd(completedPayload.stdmLeakedCr * RATE.USD_PER_CREDIT, 0);
          appendLabTrace('warn', isEn
            ? '[MODELED T+5m] STDM Observability refreshed (' + fmtInt(completedPayload.stdmLeakedCr) + ' cr burned) — telemetry only, no hard cap.'
            : '[MODELADO T+5m] STDM Observability refrescado (' + fmtInt(completedPayload.stdmLeakedCr) + ' cr quemados) — solo telemetría, sin tope duro.');
        }
      },
      {
        delay: 1550,
        fn: function () {
          const isEn = state.lang === 'en';
          const exposureUsd = completedPayload.l2LeakedCr * RATE.USD_PER_CREDIT;
          document.getElementById('lab-clock').textContent = 'T+' + lagLabel + ' (Lag)';
          document.getElementById('pipe-node-2').classList.add('active');
          document.getElementById('pipe-node-5').classList.add('active');
          document.getElementById('lane-l2-leaked').textContent = fmtInt(completedPayload.l2LeakedCr) + ' cr';
          document.getElementById('lane-l2-usd').textContent = fmtUsd(exposureUsd, 0);

          if (isObserve) {
            document.getElementById('lane-l2-bar').style.width = '72%';
            document.getElementById('lane-l2-state').textContent = isEn
              ? 'WATCHDOG ALERT after ' + lagLabel + ' lag (15m cron; Observe-Only — Bot Active)'
              : 'ALERTA WATCHDOG tras rezago ' + lagLabel + ' (cron 15m; Observe-Only — Bot Activo)';
            appendLabTrace('warn', isEn
              ? '[STRESS MODEL T+' + lagLabel + '] WATCHDOG POLL (15m cron cadence): Upstream telemetry arrived after ' + lagLabel + ' lag -> pre-action exposure ' + fmtInt(completedPayload.l2LeakedCr) + ' cr (' + fmtUsd(exposureUsd, 0) + '). Mode=OBSERVE_ONLY -> Bot left Active.'
              : '[MODELO ESTRÉS T+' + lagLabel + '] SONDEO WATCHDOG (cadencia cron 15m): Telemetría origen llegó tras rezago ' + lagLabel + ' -> exposición previa ' + fmtInt(completedPayload.l2LeakedCr) + ' cr (' + fmtUsd(exposureUsd, 0) + '). Modo=OBSERVE_ONLY -> Bot Activo.');
            appendLabTrace('info', isEn
              ? '[MODELED] FinOpsAlertDispatcher -> Messaging.CustomNotification (Bell) + Admin Email (0 outbound HTTP callouts in core; AppExchange review pending).'
              : '[MODELADO] FinOpsAlertDispatcher -> Messaging.CustomNotification (Campana) + Correo Admin (0 callouts HTTP salientes en núcleo; revisión AppExchange pendiente).');
          } else {
            document.getElementById('pipe-node-3').classList.add('active');
            document.getElementById('pipe-node-4').classList.add('active');
            document.getElementById('lane-l2-bar').style.width = '90%';
            document.getElementById('lane-l2-state').textContent = isEn
              ? 'WATCHDOG TRIP after ' + lagLabel + ' telemetry lag (15m cron — stress scenario, not guaranteed cap)'
              : 'CORTE WATCHDOG tras rezago ' + lagLabel + ' (cron 15m — escenario de estrés, no tope garantizado)';
            appendLabTrace('warn', isEn
              ? '[STRESS MODEL T+' + lagLabel + '] WATCHDOG POLL (15m cron cadence): Upstream telemetry arrived after ' + lagLabel + ' lag -> pre-action exposure = ' + fmtInt(completedPayload.l2LeakedCr) + ' cr (' + fmtUsd(exposureUsd, 0) + ', stress scenario NOT guaranteed cap) -> published FinOps_Circuit_Trip__e.'
              : '[MODELO ESTRÉS T+' + lagLabel + '] SONDEO WATCHDOG (cadencia cron 15m): Telemetría origen llegó tras rezago ' + lagLabel + ' -> exposición previa = ' + fmtInt(completedPayload.l2LeakedCr) + ' cr (' + fmtUsd(exposureUsd, 0) + ', escenario de estrés NO tope garantizado) -> publicó FinOps_Circuit_Trip__e.');
            appendLabTrace('ok', isEn
              ? '[MODELED ASYNC] AgentKillSwitchQueueable -> BotVersionActivationStatus.InActive (Queueable handoff timing is a Modeled Scenario Assumption — Requires Live Org Benchmark).'
              : '[MODELADO ASYNC] AgentKillSwitchQueueable -> BotVersionActivationStatus.InActive (El tiempo de ejecución Queueable es un Supuesto Modelado — Requiere Benchmark en Org Real).');
          }
          triggerLabAlertToast(completedPayload);
        }
      },
      {
        delay: 2300,
        fn: function () {
          const isEn = state.lang === 'en';
          appendLabTrace('crit', isEn
            ? '[STRESS MODEL T+' + dwLabel + '] Native Digital Wallet passive email arrived AFTER ' + fmtInt(completedPayload.dwLeakedCr) + ' cr (' + fmtUsd(completedPayload.dwLeakedCr * RATE.USD_PER_CREDIT, 0) + ') with NO hard stop.'
            : '[MODELO ESTRÉS T+' + dwLabel + '] Correo pasivo Digital Wallet llegó DESPUÉS de ' + fmtInt(completedPayload.dwLeakedCr) + ' cr (' + fmtUsd(completedPayload.dwLeakedCr * RATE.USD_PER_CREDIT, 0) + ') sin tope duro.');
          appendLabTrace('ok', isEn
            ? '[MODELED] LAYER 3 RECONCILIATION: DigitalWalletTelemetryService scheduled query on TenantEnrichedUsageEvent__dll (standard org limits apply).'
            : '[MODELADO] CAPA 3 CONCILIACIÓN: DigitalWalletTelemetryService consulta programada en TenantEnrichedUsageEvent__dll (aplican límites org estándar).');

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
            ? '[STRESS MODEL T+0] BURST INJECTED: ' + completedPayload.rate + ' actions/s x ' + completedPayload.crPerAction + ' cr = ' + fmtInt(completedPayload.crPerSec) + ' cr/s (' + fmtUsd(completedPayload.crPerSec * RATE.USD_PER_CREDIT, 2) + '/s) — All timings are Modeled Scenario Assumptions (Requires Live Org Benchmark).'
            : '[MODELO ESTRÉS T+0] PICO INYECTADO: ' + completedPayload.rate + ' acciones/s × ' + completedPayload.crPerAction + ' cr = ' + fmtInt(completedPayload.crPerSec) + ' cr/s (' + fmtUsd(completedPayload.crPerSec * RATE.USD_PER_CREDIT, 2) + '/s) — Todos los tiempos son Supuestos Modelados (Requiere Benchmark en Org Real).');
          document.getElementById('lane-dw-state').textContent = isEn ? 'Pipeline lag (' + dwLabel + ')...' : 'Rezago pipeline (' + dwLabel + ')...';
          document.getElementById('lane-stdm-state').textContent = isEn ? 'Modeled ~5m refresh...' : 'Supuesto refresco ~5m...';
        }
      },
      {
        delay: 320,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('pipe-node-1').classList.add('active');
          if (completedPayload.l1Applicable) {
            document.getElementById('lab-clock').textContent = 'Modeled L1';
            document.getElementById('lane-l1-bar').style.width = isObserve ? '58%' : '100%';
            document.getElementById('lane-l1-state').textContent = isObserve
              ? (isEn ? 'OBSERVED — Modeled Inline Assumption (Requires Live Org Benchmark; Bot Active)' : 'OBSERVADO — Supuesto Inline Modelado (Req. Benchmark; Bot Activo)')
              : (isEn ? 'MODELED INLINE GATE (Assumed ' + completedPayload.l1ModeledMs + ' ms — Requires Live Org Benchmark)' : 'CORTE INLINE MODELADO (Supuesto ' + completedPayload.l1ModeledMs + ' ms — Req. Benchmark)');
            document.getElementById('lane-l1-leaked').textContent = fmtInt(completedPayload.l1LeakedCr) + ' cr';
            document.getElementById('lane-l1-usd').textContent = fmtUsd(completedPayload.l1LeakedCr * RATE.USD_PER_CREDIT, 2);
            appendLabTrace(isObserve ? 'warn' : 'ok', isObserve
              ? (isEn
                ? '[MODELED L1 ASSUMPTION] MeterWard_Budget_Check_Subflow observed OVER_CAP -> allowed execution & queued native alert (Requires Live Org Benchmark).'
                : '[SUPUESTO MODELADO C1] MeterWard_Budget_Check_Subflow observó OVER_CAP -> permitió ejecución y encoló alerta nativa (Requiere Benchmark en Org Real).')
              : (isEn
                ? '[MODELED L1 ASSUMPTION] FinOpsGuardrailService.checkBudget() -> Cache.Org.get(local.FinOpsGuard) = OVER_CAP (Assumed ' + completedPayload.l1ModeledMs + ' ms — Requires Live Org Benchmark).'
                : '[SUPUESTO MODELADO C1] FinOpsGuardrailService.checkBudget() -> Cache.Org.get(local.FinOpsGuard) = OVER_CAP (Supuesto ' + completedPayload.l1ModeledMs + ' ms — Requiere Benchmark en Org Real).'));
          } else {
            document.getElementById('lab-clock').textContent = 'Unwrapped';
            document.getElementById('lane-l1-bar').style.width = '18%';
            document.getElementById('lane-l1-state').textContent = isEn ? 'N/A (Native bot unwrapped -> Async Layer 2)' : 'N/A (Bot nativo sin wrapper -> Capa 2 Asíncrona)';
            document.getElementById('lane-l1-leaked').textContent = isEn ? 'Fallback L2' : 'Respaldo C2';
            document.getElementById('lane-l1-usd').textContent = isEn ? 'No inline cap' : 'Sin corte inline';
            appendLabTrace('warn', isEn
              ? '[MODELED] LAYER 1 NOT APPLICABLE: Unwrapped native Agentforce bot bypasses inline wrapper -> escalates to async Layer 2.'
              : '[MODELADO] CAPA 1 NO APLICA: Bot nativo sin wrapper omite el control inline -> escala a Capa 2 asíncrona.');
          }
          document.getElementById('pipe-node-2').classList.add('active');
          appendLabTrace('info', isEn
            ? '[MODELED] EventBus.publish(FinOps_Usage_Pulse__e) -> async aggregation (avoids synchronous row locks).'
            : '[MODELADO] EventBus.publish(FinOps_Usage_Pulse__e) -> agregación asíncrona (evita bloqueos síncronos de fila).');
        }
      },
      {
        delay: 820,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('pipe-node-3').classList.add('active');
          document.getElementById('lab-clock').textContent = 'Async Event';
          document.getElementById('lane-l2-bar').style.width = '48%';
          document.getElementById('lane-l2-state').textContent = isObserve
            ? (isEn ? 'Dispatching native alert...' : 'Enviando alerta nativa...')
            : (isEn ? 'Queueable enqueued (modeled)...' : 'Queueable encolado (modelado)...');
          appendLabTrace('info', isEn
            ? '[MODELED] FinOps_Circuit_Trip__e -> FinOpsCircuitTripTrigger ' + (isObserve ? 'invoked FinOpsAlertDispatcher (Observe-Only).' : 'enqueued AgentKillSwitchQueueable (decoupled from MIXED_DML_OPERATION).')
            : '[MODELADO] FinOps_Circuit_Trip__e -> FinOpsCircuitTripTrigger ' + (isObserve ? 'invocó FinOpsAlertDispatcher (Observe-Only).' : 'encoló AgentKillSwitchQueueable (desacoplado de MIXED_DML_OPERATION).'));
        }
      },
      {
        delay: 1400,
        fn: function () {
          const isEn = state.lang === 'en';
          if (!isObserve) document.getElementById('pipe-node-4').classList.add('active');
          document.getElementById('pipe-node-5').classList.add('active');
          document.getElementById('lab-clock').textContent = 'Modeled L2';
          document.getElementById('lane-l2-bar').style.width = isObserve ? '65%' : '100%';
          document.getElementById('lane-l2-state').textContent = isObserve
            ? (isEn ? 'ALERT ONLY — Modeled Async Assumption (' + (completedPayload.l2ModeledMs / 1000).toFixed(2) + 's; Benchmark Req.)' : 'SOLO ALERTA — Supuesto Async Modelado (' + (completedPayload.l2ModeledMs / 1000).toFixed(2) + 's; Req. Benchmark)')
            : (isEn ? 'MODELED ASYNC BOT INACTIVE (Assumed ' + (completedPayload.l2ModeledMs / 1000).toFixed(2) + 's — Requires Live Org Benchmark)' : 'BOT INACTIVO ASYNC MODELADO (Supuesto ' + (completedPayload.l2ModeledMs / 1000).toFixed(2) + 's — Req. Benchmark)');
          document.getElementById('lane-l2-leaked').textContent = fmtInt(completedPayload.l2LeakedCr) + ' cr';
          document.getElementById('lane-l2-usd').textContent = fmtUsd(completedPayload.l2LeakedCr * RATE.USD_PER_CREDIT, 2);
          appendLabTrace(isObserve ? 'warn' : 'ok', isObserve
            ? (isEn
              ? '[MODELED L2 ASSUMPTION] OBSERVE-ONLY ALERT: Messaging.CustomNotification (Bell) + Admin Email (0 outbound HTTP callouts in core; AppExchange review pending). Bot left Active.'
              : '[SUPUESTO MODELADO C2] ALERTA OBSERVE-ONLY: Messaging.CustomNotification (Campana) + Correo Admin (0 callouts HTTP en núcleo; revisión AppExchange pendiente). Bot Activo.')
            : (isEn
              ? '[MODELED L2 ASSUMPTION] KILL-SWITCH: BotVersionActivation = InActive (Assumed ' + (completedPayload.l2ModeledMs / 1000).toFixed(2) + 's Queueable handoff — Requires Live Org Benchmark) + FinOpsAlertDispatcher (0 outbound HTTP callouts in core).'
              : '[SUPUESTO MODELADO C2] KILL-SWITCH: BotVersionActivation = InActive (Supuesto ' + (completedPayload.l2ModeledMs / 1000).toFixed(2) + 's Queueable — Requiere Benchmark en Org Real) + FinOpsAlertDispatcher (0 callouts HTTP en núcleo).'));
          triggerLabAlertToast(completedPayload);
        }
      },
      {
        delay: 1950,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('lab-clock').textContent = 'T+5m (Model)';
          document.getElementById('lane-stdm-bar').style.width = '78%';
          document.getElementById('lane-stdm-state').textContent = isEn ? 'Modeled ~5m refresh (NO STOP)' : 'Supuesto refresco ~5m (SIN FRENO)';
          document.getElementById('lane-stdm-leaked').textContent = fmtInt(completedPayload.stdmLeakedCr) + ' cr';
          document.getElementById('lane-stdm-usd').textContent = fmtUsd(completedPayload.stdmLeakedCr * RATE.USD_PER_CREDIT, 0);
          appendLabTrace('warn', isEn
            ? '[MODELED T+5m] Native STDM Observability refreshed (' + fmtInt(completedPayload.stdmLeakedCr) + ' cr burned) — telemetry only, no hard cap.'
            : '[MODELADO T+5m] STDM Observability refrescado (' + fmtInt(completedPayload.stdmLeakedCr) + ' cr quemados) — solo telemetría, sin tope duro.');
        }
      },
      {
        delay: 2500,
        fn: function () {
          const isEn = state.lang === 'en';
          document.getElementById('pipe-node-5').classList.add('active');
          appendLabTrace('crit', isEn
            ? '[STRESS MODEL T+' + dwLabel + '] Native Digital Wallet passive alert fired AFTER ' + fmtInt(completedPayload.dwLeakedCr) + ' cr (' + fmtUsd(completedPayload.dwLeakedCr * RATE.USD_PER_CREDIT, 0) + ') with NO hard stop.'
            : '[MODELO ESTRÉS T+' + dwLabel + '] Alerta pasiva Digital Wallet disparada DESPUÉS de ' + fmtInt(completedPayload.dwLeakedCr) + ' cr (' + fmtUsd(completedPayload.dwLeakedCr * RATE.USD_PER_CREDIT, 0) + ') sin tope duro.');
          appendLabTrace('ok', isEn
            ? '[MODELED] LAYER 3 RECONCILIATION: DigitalWalletTelemetryService scheduled reconciliation on TenantEnrichedUsageEvent__dll (standard org limits apply).'
            : '[MODELADO] CAPA 3 CONCILIACIÓN: DigitalWalletTelemetryService conciliación programada en TenantEnrichedUsageEvent__dll (aplican límites org estándar).');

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
        '- <filterFormula>TRUE</filterFormula> <!-- Fires on EVERY Lead edit! Unfiltered DML fan-out -->',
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
        '+ <sandboxThrottleCap>2500</sandboxThrottleCap> <!-- Caps shared-pool Sandbox QA burn -->'
      ]
    },
    pr439: {
      titleEs: 'PR #439 — Acción consulta de pedidos con Guardrail inline y pre-filtro',
      titleEn: 'PR #439 — Guarded Order Status action with inline wrapper & deterministic pre-filter',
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
        '+ // Guardrail Pattern Detected (Exit Code 0)',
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
        '+     // Execute metered Agentforce action inside configured cap (Modeled Assumption — Benchmark Required)',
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
    document.getElementById('pr-sandbox-credits').textContent = fmtInt(sbxCreditsMo) + (isEn ? ' cr • Shared Prod Pool (No Native Sub-Quota)' : ' cr • Pool Compartido (Sin Sub-Cuota Nativa)');
    document.getElementById('pr-annual-usd').textContent = fmtUsd(combinedAnnualUsd, 0) + perYr;
    document.getElementById('pr-meterward-savings').textContent =
      savingsAnnualUsd > 0
        ? fmtUsd(savingsAnnualUsd, 0) + perYr
        : (isEn ? 'Optimal (-28% modeled)' : 'Óptimo (-28% modelado)');

    // Findings
    const findings = [];
    if (trap10x) {
      findings.push({
        sev: 'critical',
        code: 'MeterWard-DML-FANOUT',
        title: isEn ? 'Unfiltered DML-to-AI Fan-Out Risk (Missing Entry Filter / ISCHANGED Guard)' : 'Riesgo Fan-Out DML-a-IA Sin Filtro (Sin Condición de Entrada / ISCHANGED)',
        body: isEn
          ? 'Record-triggered automation invokes metered Agentforce actions (20 cr list) on bulk/routine DML updates without an ISCHANGED() entry guard.'
          : 'La automatización disparada por registro invoca acciones Agentforce (20 cr lista) en cambios masivos/rutinarios sin filtro ISCHANGED().'
      });
    }
    if (loopRisk) {
      findings.push({
        sev: 'critical',
        code: 'MeterWard-APEX-LOOP',
        title: isEn ? 'Unbounded Queueable / Recursion Burn Risk' : 'Riesgo de Bucle Queueable / Recursión Sin Tope',
        body: isEn
          ? 'Async retry or Flow loop lacks max-retry ceiling and FinOps circuit check. Error retries can amplify monthly consumption significantly.'
          : 'Reintento asíncrono o bucle en Flow sin techo de reintentos ni verificación de circuito FinOps. Los reintentos pueden amplificar el consumo mensual.'
      });
    }
    if (sbxUsdMo >= 500) {
      findings.push({
        sev: 'warn',
        code: 'MeterWard-SBX-POOL',
        title: isEn ? 'Unthrottled Shared-Pool Sandbox Burn (16 cr/action)' : 'Consumo Sandbox en Pool Compartido Sin Tope (16 cr/acción)',
        body: isEn
          ? fmtInt(sbxRuns) + ' QA runs consume ' + fmtUsd(sbxUsdMo, 0) + '/mo (' + fmtInt(sbxCreditsMo) + ' cr list) from the shared production pool without native Sandbox sub-quotas.'
          : fmtInt(sbxRuns) + ' pruebas QA consumen ' + fmtUsd(sbxUsdMo, 0) + '/mes (' + fmtInt(sbxCreditsMo) + ' cr lista) del pool compartido de producción sin sub-cuotas nativas de Sandbox.'
      });
    }
    if (!wrapped) {
      findings.push({
        sev: 'warn',
        code: 'MeterWard-NO-GUARD',
        title: isEn ? 'Missing FinOpsGuardrailService.checkBudget() Wrapper' : 'Falta Wrapper FinOpsGuardrailService.checkBudget()',
        body: isEn
          ? 'Action cannot be gated inline by Layer 1 Platform Cache (timings require live org benchmark). Add the prebuilt subflow or wrapper before production deploy.'
          : 'La acción no puede filtrarse en línea desde Platform Cache Capa 1 (los tiempos requieren benchmark en org real). Añade el subflow o wrapper antes de producción.'
      });
    }
    if (findings.length === 0) {
      findings.push({
        sev: 'pass',
        code: 'MeterWard-PASS-2GP',
        title: isEn ? 'Per-Resource Guardrail & Deterministic Pre-Filter Detected' : 'Guardrail Por Recurso y Pre-Filtro Determinista Detectados',
        body: isEn
          ? 'Layer 1 checkBudget() present (no Agentforce action calls in guardrail core; org limits apply), WITH USER_MODE enforced, Sandbox load bounded.'
          : 'Capa 1 checkBudget() presente (sin invocaciones Agentforce en el núcleo guardrail; aplican límites org), WITH USER_MODE aplicado y carga Sandbox acotada.'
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
      '### MeterWard FinOps Guard — Pre-Deploy Credit-Diff Preview (ILLUSTRATIVE SIMULATION OUTPUT)',
      '| Metric | Sandbox (16 cr list) | Production (' + effectiveProdCrPerCall + ' cr list) | Verdict |',
      '| :--- | ---: | ---: | :---: |',
      '| Modeled Monthly Flex Credits | ' + fmtInt(sbxCreditsMo) + ' cr | ' + fmtInt(prodCreditsMo) + ' cr | **' + verdict + '** |',
      '| Illustrative Monthly List Estimate | ' + fmtUsd(sbxUsdMo, 0) + ' | ' + fmtUsd(prodUsdMo, 0) + ' | Exit `' + exitCode + '` |',
      '| Illustrative Annualized Impact | ' + fmtUsd(sbxUsdMo * 12, 0) + ' | ' + fmtUsd(prodUsdMo * 12, 0) + ' | ' + fmtUsd(combinedAnnualUsd, 0) + '/yr |',
      '',
      '**Detected Rules:** ' + findings.map(function (f) { return '`' + f.code + '`'; }).join(', '),
      '**Recommended Action:** ' + (verdict === 'PASS'
        ? 'Per-resource guardrails detected. Validate real volume with `--monthly-volume` and contracted rates via `--rate-card`.'
        : 'Wrap action with `FinOpsGuardrailService.checkBudget()` and eliminate unfiltered DML fan-out / recursion loops (modeled list delta: ' + fmtUsd(savingsAnnualUsd, 0) + '/yr; actual savings depend on contracted rates & org volume).')
    ].join('\n') : [
      '### MeterWard FinOps Guard — Vista Previa CI/CD Credit-Diff (SALIDA DE SIMULACIÓN ILUSTRATIVA)',
      '| Métrica | Sandbox (16 cr lista) | Producción (' + effectiveProdCrPerCall + ' cr lista) | Veredicto |',
      '| :--- | ---: | ---: | :---: |',
      '| Flex Credits Mensuales Modelados | ' + fmtInt(sbxCreditsMo) + ' cr | ' + fmtInt(prodCreditsMo) + ' cr | **' + verdict + '** |',
      '| Estimación Lista Mensual Ilustrativa | ' + fmtUsd(sbxUsdMo, 0) + ' | ' + fmtUsd(prodUsdMo, 0) + ' | Salida `' + exitCode + '` |',
      '| Impacto Anualizado Ilustrativo | ' + fmtUsd(sbxUsdMo * 12, 0) + ' | ' + fmtUsd(prodUsdMo * 12, 0) + ' | ' + fmtUsd(combinedAnnualUsd, 0) + '/año |',
      '',
      '**Reglas Detectadas:** ' + findings.map(function (f) { return '`' + f.code + '`'; }).join(', '),
      '**Acción Recomendada:** ' + (verdict === 'PASS'
        ? 'Guardrails por recurso detectados. Valida el volumen real con `--monthly-volume` y tarifas contratadas vía `--rate-card`.'
        : 'Envuelve la acción con `FinOpsGuardrailService.checkBudget()` y elimina fan-out DML sin filtro / bucles (delta lista modelado: ' + fmtUsd(savingsAnnualUsd, 0) + '/año; el ahorro real depende de tarifas contratadas y volumen).')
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
      catEs: 'Consumo Dentro de Tolerancia (Muestra)',
      catEn: 'Usage Within Tolerance (Sample)',
      verifiedCr: 3420000, billedCr: 3425000, sev: 'ok',
      evidenceEn: 'Illustrative sample delta <0.15% (rounding tolerance).',
      evidenceEs: 'Delta ilustrativo de muestra <0.15% (tolerancia de redondeo).'
    },
    {
      id: 'apr26', periodEn: 'Apr 2026', periodEs: 'Abr 2026', selected: false,
      catEs: 'Variación Menor de Propagación de Etiquetas (Muestra)',
      catEn: 'Minor Tag Propagation Lag Variance (Sample)',
      verifiedCr: 3610000, billedCr: 3630000, sev: 'low',
      evidenceEn: 'Illustrative custom tag delay (0.55% variance; review against invoice cutoff).',
      evidenceEs: 'Retraso ilustrativo de etiquetas (variación 0.55%; revisar corte de factura).'
    },
    {
      id: 'may26', periodEn: 'May 2026', periodEs: 'May 2026', selected: true,
      catEs: 'Posible Diferencia CXI / Data 360 — Pendiente de Revisión',
      catEn: 'Potential CXI / Data 360 Metering Variance — Pending Review',
      verifiedCr: 3890000, billedCr: 4310000, sev: 'critical',
      evidenceEn: 'Sample +420,000 cr delta flagged for human review; joint CXI and Agentforce usage alone does NOT prove double-billing.',
      evidenceEs: 'Delta de muestra +420,000 cr marcado para revisión humana; el uso conjunto de CXI y Agentforce NO prueba doble facturación.'
    },
    {
      id: 'jun26', periodEn: 'Jun 2026', periodEs: 'Jun 2026', selected: true,
      catEs: 'Pico de Volumen por Fan-Out DML-a-IA — Pendiente de Revisión',
      catEn: 'Unfiltered DML-to-AI Fan-Out Volume Variance — Pending Review',
      verifiedCr: 4050000, billedCr: 4730000, sev: 'critical',
      evidenceEn: 'Sample +680,000 cr variance requires Order Form rate-card reconciliation before any vendor inquiry.',
      evidenceEs: 'Variación de muestra +680,000 cr requiere conciliación con el Order Form antes de cualquier consulta al proveedor.'
    },
    {
      id: 'jul26', periodEn: 'Jul 2026', periodEs: 'Jul 2026', selected: true,
      catEs: 'Posible Diferencia de Tarifa Sandbox (20 cr vs 16 cr) — Pendiente',
      catEn: 'Potential Sandbox Rate Variance (20 cr vs 16 cr) — Pending Review',
      verifiedCr: 4120000, billedCr: 4310000, sev: 'warn',
      evidenceEn: 'Illustrative +190,000 cr variance — verify Sandbox entitlement terms on signed Order Form.',
      evidenceEs: 'Variación ilustrativa +190,000 cr — verificar términos de Sandbox en el Order Form firmado.'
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
        badge: isEn ? 'MODELED SENSITIVITY' : 'SENSIBILIDAD MODELADA',
        cost: flexWithMwAnnual,
        note: isEn
          ? 'Illustrative model: ' + discountPct + '% Order Form discount, -18% modeled waste assumption & MeterWard 2GP (' + fmtUsd(mwLicense, 0) + '/yr). Does not reduce committed unused prepaid pools.'
          : 'Modelo ilustrativo: ' + discountPct + '% dto. Order Form, supuesto -18% de reducción operativa y MeterWard 2GP (' + fmtUsd(mwLicense, 0) + '/año). No reduce pools prepagos ya comprometidos.',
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
      ? '<strong>Illustrative Sensitivity Summary:</strong> Under these modeled assumptions, <strong>' + escapeHtml(bestModel.title) + '</strong> models lowest at <strong>' + fmtUsd(bestModel.cost, 0) + '/yr</strong> (delta up to <strong>' + fmtUsd(savingsVsWorst, 0) + '/yr</strong> vs highest option and <strong>' + fmtUsd(savingsVsMule, 0) + '/yr</strong> vs Flex + MuleSoft; validate against your signed Order Form &amp; committed minimums).'
      : '<strong>Resumen Ilustrativo de Sensibilidad:</strong> Bajo estos supuestos modelados, <strong>' + escapeHtml(bestModel.title) + '</strong> resulta menor con <strong>' + fmtUsd(bestModel.cost, 0) + '/año</strong> (diferencia de hasta <strong>' + fmtUsd(savingsVsWorst, 0) + '/año</strong> vs opción más alta y <strong>' + fmtUsd(savingsVsMule, 0) + '/año</strong> vs Flex + MuleSoft; validar con tu Order Form firmado y mínimos comprometidos).';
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
      'Simulation_Basis', 'Cost_Center_GL', 'Department_BU', 'Std_Actions_20cr', 'Voice_Actions_30cr', 'Sandbox_Actions_16cr',
      'Total_Flex_Credits', 'List_Unit_Rate_USD', 'Estimated_Monthly_Cost_USD', 'Projected_Annual_RunRate_USD', 'Monthly_Budget_USD',
      'Budget_Variance_USD', 'ERP_Schema_Note'
    ];
    const rows = [header.map(csvCell).join(',')];
    cfoDepts.forEach(function (d) {
      const m = computeDeptMetrics(d);
      rows.push([
        'ILLUSTRATIVE_SIMULATION_MODELED_ASSUMPTIONS_ONLY',
        d.gl, deptName(d), d.std, d.voice, d.sbx, m.totalCr,
        RATE.USD_PER_CREDIT.toFixed(3), m.monthlyUsd.toFixed(2), (m.monthlyUsd * 12).toFixed(2),
        d.budget.toFixed(2), m.varianceUsd.toFixed(2), 'Validate_Schema_And_BillingPeriodEnd_Before_ERP_or_FOCUS_Import'
      ].map(csvCell).join(','));
    });
    const csv = '\uFEFF' + rows.join('\r\n');
    downloadBlob('MeterWard-illustrative-estimated-allocation-2026.csv', csv, 'text/csv;charset=utf-8;');
    showToast(state.lang === 'en' ? 'Illustrative Estimated Allocation CSV downloaded (validate schema before ERP/FOCUS import).' : 'CSV ilustrativo de reparto estimado descargado (validar esquema antes de importar a ERP/FOCUS).');
  }

  function exportDisputeCsv() {
    const selected = cfoAnomalies.filter(function (a) { return a.selected; });
    const header = [
      'Simulation_Basis', 'Billing_Period', 'Illustrative_Variance_Category', 'Sample_Usage_Credits', 'Sample_Billed_Credits',
      'Potential_Delta_Credits', 'List_Rate_USD', 'Potential_Variance_Pending_Review_USD', 'Review_Note'
    ];
    const rows = [header.map(csvCell).join(',')];
    selected.forEach(function (a) {
      const delta = Math.max(0, a.billedCr - a.verifiedCr);
      rows.push([
        'ILLUSTRATIVE_SIMULATION_MODELED_ASSUMPTIONS_ONLY',
        anomPeriod(a), state.lang === 'en' ? a.catEn : a.catEs, a.verifiedCr, a.billedCr,
        delta, RATE.USD_PER_CREDIT.toFixed(3), (delta * RATE.USD_PER_CREDIT).toFixed(2), anomEvidence(a)
      ].map(csvCell).join(','));
    });
    const csv = '\uFEFF' + rows.join('\r\n');
    downloadBlob('MeterWard-illustrative-potential-variance-2026.csv', csv, 'text/csv;charset=utf-8;');
    showToast(state.lang === 'en' ? 'Illustrative Potential Variance CSV downloaded (modeled assumptions only).' : 'CSV ilustrativo de posibles variaciones descargado (solo supuestos modelados).');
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
      : '<tr><td colspan="6">' + (isEn ? 'No sample variance periods selected.' : 'No hay períodos de muestra seleccionados.') + '</td></tr>';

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
      '<div class="paper-illustrative-banner mono">' + (isEn
        ? 'ILLUSTRATIVE SIMULATION OUTPUT — Modeled Assumptions Only (Not Live Customer Org Data; Potential Variances Require Contractual Reconciliation &amp; Human Review)'
        : 'SALIDA DE SIMULACIÓN ILUSTRATIVA — Solo Supuestos Modelados (No Son Datos Reales de Cliente; Las Posibles Diferencias Requieren Conciliación Contractual y Revisión Humana)') + '</div>',
      '<div class="paper-header">',
      '  <div>',
      '    <div class="mono" style="font-size:11px;color:#0159A3;font-weight:700;">' + (isEn ? 'METERWARD FINOPS GUARD v2.5.1-rc1 • ILLUSTRATIVE VARIANCE PREVIEW' : 'METERWARD FINOPS GUARD v2.5.1-rc1 • VISTA PREVIA ILUSTRATIVA DE VARIACIONES') + '</div>',
      '    <h2 style="margin:4px 0 2px;font-size:20px;">' + (isEn ? 'Illustrative Potential Billing Variance &amp; Estimated Allocation Preview' : 'Vista Previa Ilustrativa de Posibles Variaciones y Reparto Estimado') + '</h2>',
      '    <div style="font-size:12px;color:#475569;">' + (isEn ? 'Zero-Egress Core (0 Outbound HTTP Callouts in Apex/LWC; AppExchange Security Review Scope Pending)' : 'Núcleo Zero-Egress (0 Callouts HTTP Salientes en Apex/LWC; Alcance AppExchange Security Review Pendiente)') + '</div>',
      '  </div>',
      '  <div class="mono paper-header-meta">',
      '    <div><strong>' + (isEn ? 'Date:' : 'Fecha:') + '</strong> ' + today + '</div>',
      '    <div><strong>' + (isEn ? 'List Rate:' : 'Tarifa Lista:') + '</strong> USD 500 / 100k cr</div>',
      '    <div><strong>' + (isEn ? 'Status:' : 'Estado:') + '</strong> ' + (isEn ? 'SIMULATION SAMPLE' : 'MUESTRA SIMULADA') + '</div>',
      '  </div>',
      '</div>',

      '<div class="paper-summary-grid">',
      '  <div class="paper-metric"><span>' + (isEn ? 'Potential Variance (Pending Review)' : 'Posible Diferencia (Pendiente Revisión)') + '</span><strong class="mono">' + fmtUsd(totalClaimUsd, 2) + '</strong></div>',
      '  <div class="paper-metric"><span>' + (isEn ? 'Sample Variance Credits' : 'Créditos en Revisión (Muestra)') + '</span><strong class="mono">' + fmtInt(totalDeltaCr) + ' cr</strong></div>',
      '  <div class="paper-metric"><span>' + (isEn ? 'Modeled Monthly Org Run-Rate' : 'Run-Rate Mensual Modelado') + '</span><strong class="mono">' + fmtUsd(totalMoUsd, 2) + '</strong></div>',
      '</div>',

      '<h4>1. ' + (isEn ? 'Illustrative Potential Variance Items (Requires Contractual Verification)' : 'Elementos Ilustrativos de Posible Diferencia (Requieren Verificación Contractual)') + '</h4>',
      '<table><thead><tr><th>' + (isEn ? 'Period' : 'Período') + '</th><th>' + (isEn ? 'Illustrative Finding &amp; Review Note' : 'Hallazgo Ilustrativo y Nota de Revisión') + '</th><th>' + (isEn ? 'Sample Usage (cr)' : 'Uso Muestra (cr)') + '</th><th>' + (isEn ? 'Sample Billed (cr)' : 'Facturado Muestra (cr)') + '</th><th>Delta (cr)</th><th>' + (isEn ? 'Potential Variance (USD)' : 'Posible Diferencia (USD)') + '</th></tr></thead><tbody>' + rowsHtml + '</tbody></table>',

      '<h4>2. ' + (isEn ? 'Estimated Department Allocation (Monthly — Validate Before ERP Import)' : 'Reparto Estimado por Departamento (Mensual — Validar Antes de Importar a ERP)') + '</h4>',
      '<table><thead><tr><th>' + (isEn ? 'GL Code' : 'Código GL') + '</th><th>' + (isEn ? 'Department / BU' : 'Departamento / BU') + '</th><th>Flex Credits</th><th>' + (isEn ? 'Estimated (USD)' : 'Estimado (USD)') + '</th><th>' + (isEn ? 'Budget (USD)' : 'Presupuesto (USD)') + '</th></tr></thead><tbody>' + deptRowsHtml + '</tbody></table>',

      '<h4>3. ' + (isEn ? 'Scope &amp; Review Disclaimer' : 'Aviso de Alcance y Revisión') + '</h4>',
      '<p style="font-size:12px;line-height:1.6;color:#334155;">' + (isEn
        ? '<strong>ILLUSTRATIVE SIMULATION OUTPUT — Modeled Assumptions Only.</strong> All figures above are synthetic sample numbers modeled at published list pricing (USD 0.005/credit). Potential variances totaling <strong>' + fmtUsd(totalClaimUsd, 2) + '</strong> (' + fmtInt(totalDeltaCr) + ' Flex Credits) are for demonstration only and do not constitute audited invoice discrepancies, legal advice, or accounting advice. Before submitting any vendor inquiry, reconcile closed source invoices, signed Order Form tiers, committed entitlements, credit memos, and human approvals.'
        : '<strong>SALIDA DE SIMULACIÓN ILUSTRATIVA — Solo Supuestos Modelados.</strong> Todas las cifras anteriores son ejemplos sintéticos modelados al tarifario público de lista (USD 0.005/crédito). Las posibles diferencias por <strong>' + fmtUsd(totalClaimUsd, 2) + '</strong> (' + fmtInt(totalDeltaCr) + ' Flex Credits) son solo demostrativas y no constituyen auditoría contable ni asesoría legal. Antes de enviar cualquier consulta al proveedor, concilia facturas cerradas, tramos firmados del Order Form, compromisos prepagos, notas de crédito y aprobaciones humanas.') + '</p>'
    ].join('');
  }

  function openForensicDisputeModal(triggerEl) {
    state.activeReportMode = 'dispute';
    document.getElementById('modal-dispute-badge').textContent = t('disputeBadge');
    document.getElementById('modal-dispute-title').textContent = t('disputeModalTitle');
    document.getElementById('dispute-btn-csv-modal').classList.remove('hidden');
    document.getElementById('dispute-report-content').innerHTML = renderForensicDisputeHtml();
    openModal('modal-dispute', triggerEl);
  }

  /* ==========================================================================
     MODULE 5: HONEST CFO ROI CALCULATOR + COMPETITIVE MATRIX + GUIDED TOUR
     ========================================================================== */
  const COMP_ROWS = [
    {
      capEn: 'Active Spend Cap / Circuit-Breaker (Wrapped Actions)',
      capEs: 'Tope Activo de Gasto / Circuit-Breaker (Acciones con Wrapper)',
      mwEn: 'YES — Inline cache gate + async bot stop (Modeled Assumption — Requires Live Org Benchmark)',
      mwEs: 'SÍ — Control inline en cache + parada async (Supuesto Modelado — Requiere Benchmark en Org Real)',
      dwEn: 'NO (Passive monitoring & threshold alerts; bills overages in arrears)',
      dwEs: 'NO (Monitoreo pasivo y alertas; factura overages en mora)',
      msEn: 'External API / LLM gateway focus (not native Apex/Flow Flex Credit caps)',
      msEs: 'Enfoque gateway API / LLM externo (no topes Flex Credits nativos en Apex/Flow)',
      diyEn: 'Custom engineering (must handle concurrency, row locks & mixed DML)',
      diyEs: 'Ingeniería propia (debe gestionar concurrencia, bloqueos y Mixed DML)'
    },
    {
      capEn: 'Prebuilt Drag-and-Drop Subflow (MeterWard_Budget_Check_Subflow)',
      capEs: 'Subflow Arrastrar y Soltar (MeterWard_Budget_Check_Subflow)',
      mwEn: 'YES (Prebuilt Flow Subflow + Guided Setup)',
      mwEs: 'SÍ (Subflow preconstruido + Configuración Guiada)',
      dwEn: 'NO', dwEs: 'NO',
      msEn: 'NO (External proxy required)', msEs: 'NO (Requiere proxy externo)',
      diyEn: 'Must build & maintain per Flow', diyEs: 'Requiere construir y mantener por Flow'
    },
    {
      capEn: 'Scheduled 15-Min Watchdog Cron (FinOpsAnomalyWatchdogScheduler)',
      capEs: 'Cron Watchdog Cada 15 Min (FinOpsAnomalyWatchdogScheduler)',
      mwEn: 'YES — 15m cron polling cadence (NOT guaranteed detection latency; bounded by upstream telemetry lag)',
      mwEs: 'SÍ — Cadencia cron 15m (NO latencia garantizada; acotada por el rezago de telemetría origen)',
      dwEn: 'NO (Multi-hour pipeline lag, passive alerts only)',
      dwEs: 'NO (Rezago pipeline multi-hora, solo alertas pasivas)',
      msEn: 'NO (Does not inspect native unwrapped Flows)',
      msEs: 'NO (No inspecciona Flows nativos sin wrapper)',
      diyEn: 'Manual scheduled Apex + governor maintenance',
      diyEs: 'Apex programado manual + mantenimiento de límites'
    },
    {
      capEn: 'Native Bell & Email Alerts (Messaging.CustomNotification)',
      capEs: 'Alertas Nativas Campana y Correo (Messaging.CustomNotification)',
      mwEn: 'YES — Zero-Egress Core (0 Outbound HTTP Callouts in Apex/LWC; AppExchange Security Review Scope Pending)',
      mwEs: 'SÍ — Núcleo Zero-Egress (0 Callouts HTTP Salientes en Apex/LWC; Alcance AppExchange Security Review Pendiente)',
      dwEn: 'Delayed passive email only (multi-hour lag)',
      dwEs: 'Solo correo pasivo diferido (rezago multi-hora)',
      msEn: 'External webhooks / Slack (additional security review)',
      msEs: 'Webhooks externos / Slack (revisión de seguridad adicional)',
      diyEn: 'Org email limits & silent failure risk',
      diyEs: 'Límites de correo y riesgo de fallos silenciosos'
    },
    {
      capEn: 'Post-Install Defaults & Onboarding (FinOpsPostInstallHandler)',
      capEs: 'Valores Post-Instalación y Arranque (FinOpsPostInstallHandler)',
      mwEn: 'Guided Setup + Prebuilt Subflow (15–30 min typical admin setup; Observe-Only defaults)',
      mwEs: 'Configuración Guiada + Subflow Preconstruido (15–30 min típico; defaults Observe-Only)',
      dwEn: 'Built-in passive dashboards (requires enabling alerts)',
      dwEs: 'Tableros pasivos nativos (requiere activar alertas)',
      msEn: 'Weeks of architecture & MuleSoft licensing',
      msEs: 'Semanas de arquitectura y licenciamiento MuleSoft',
      diyEn: 'Ongoing internal engineering maintenance',
      diyEs: 'Mantenimiento continuo de ingeniería interna'
    },
    {
      capEn: 'Sandbox Credit Visibility (16 cr/action)',
      capEs: 'Visibilidad de Créditos en Sandbox (16 cr/acción)',
      mwEn: 'YES — Environment detection + CI/CD pre-deploy estimator',
      mwEs: 'SÍ — Detección de entorno + estimador CI/CD pre-deploy',
      dwEn: 'Shared Production Pool Without Native Sandbox Sub-Quotas',
      dwEs: 'Pool Compartido de Producción Sin Sub-Cuotas Nativas de Sandbox',
      msEn: 'NO', msEs: 'NO',
      diyEn: 'Manual tracking spreadsheets', diyEs: 'Hojas de cálculo manuales'
    },
    {
      capEn: 'Guardrail Core Credit Overhead',
      capEs: 'Sobrecosto de Créditos del Núcleo Guardrail',
      mwEn: 'No Agentforce action calls in guardrail core (Apex/Platform Cache/Event org limits apply)',
      mwEs: 'Sin invocaciones Agentforce en el núcleo guardrail (aplican límites org de Apex/Cache/Eventos)',
      dwEn: 'Included (view-only)', dwEs: 'Incluido (solo lectura)',
      msEn: 'Anypoint + Gateway licensing & metering overhead',
      msEs: 'Licenciamiento y sobrecosto Anypoint + Gateway',
      diyEn: '20 cr/check if mistakenly implemented as Agent Action',
      diyEs: '20 cr/chequeo si se implementa por error como Agent Action'
    },
    {
      capEn: 'Pre-Deploy CI/CD Credit-Diff Gate (MIT CLI)',
      capEs: 'Gate CI/CD Pre-Deploy Credit-Diff (CLI MIT)',
      mwEn: 'YES — Open-source MIT before-vs-after diff CLI (LICENSE-MIT-CLI.txt)',
      mwEs: 'SÍ — CLI Open-Source MIT diff antes-vs-después (LICENSE-MIT-CLI.txt)',
      dwEn: 'NO', dwEs: 'NO',
      msEn: 'NO', msEs: 'NO',
      diyEn: 'Must build & maintain custom parser', diyEs: 'Requiere construir analizador propio'
    },
    {
      capEn: 'Data Egress Perimeter',
      capEs: 'Perímetro de Egreso de Datos',
      mwEn: 'Zero-Egress Core (0 Outbound HTTP Callouts in Apex/LWC; AppExchange Security Review Scope Pending)',
      mwEs: 'Núcleo Zero-Egress (0 Callouts HTTP Salientes en Apex/LWC; Alcance AppExchange Security Review Pendiente)',
      dwEn: 'Native Salesforce platform', dwEs: 'Plataforma nativa Salesforce',
      msEn: 'External Anypoint control plane', msEs: 'Plano de control externo Anypoint',
      diyEn: 'Customer-owned internal code', diyEs: 'Código interno del cliente'
    },
    {
      capEn: 'Estimated Cost-Center Allocation CSV',
      capEs: 'CSV de Reparto Estimado por Centro de Costos',
      mwEn: 'YES — Estimated CSV export (validate schema & BillingPeriodEnd before ERP/FOCUS import)',
      mwEs: 'SÍ — CSV de reparto estimado (validar esquema y BillingPeriodEnd antes de ERP/FOCUS)',
      dwEn: 'NO (No cost-center GL allocation)', dwEs: 'NO (Sin prorrateo por centro de costos)',
      msEn: 'NO', msEs: 'NO',
      diyEn: 'Manual monthly analyst work', diyEs: 'Trabajo mensual manual de analista'
    },
    {
      capEn: 'Potential Billing Variance Review Pack',
      capEs: 'Paquete de Revisión de Posibles Variaciones',
      mwEn: 'YES — Exportable review dossier (requires human contractual reconciliation)',
      mwEs: 'SÍ — Expediente exportable de revisión (requiere conciliación contractual humana)',
      dwEn: 'NO (Vendor billing view only)', dwEs: 'NO (Solo vista del proveedor)',
      msEn: 'NO', msEs: 'NO',
      diyEn: 'NO', diyEs: 'NO'
    },
    {
      capEn: 'Salesforce Data Storage Auto-Purge (2 KB/row)',
      capEs: 'Purga Automática Data Storage (2 KB/registro)',
      mwEn: 'YES (Nightly retention batch with Recycle Bin purge)',
      mwEs: 'SÍ (Batch nocturno de retención con vaciado de Papelera)',
      dwEn: 'N/A', dwEs: 'N/A',
      msEn: 'External log retention fees', msEs: 'Costos externos de retención de logs',
      diyEn: 'Risk of hitting Org Data Storage limits', diyEs: 'Riesgo de saturar Data Storage de la org'
    },
    {
      capEn: 'Annual Commercial Cost (Illustrative List)',
      capEs: 'Costo Comercial Anual (Lista Ilustrativa)',
      mwEn: 'USD 5,090 – USD 15,000 / yr (excl. implementation)',
      mwEs: 'USD 5,090 – USD 15,000 / año (excl. implementación)',
      dwEn: 'Included (no hard spend caps)',
      dwEs: 'Incluido (sin topes duros de gasto)',
      msEn: 'USD 24,000 – USD 120,000+ / yr (illustrative)',
      msEs: 'USD 24,000 – USD 120,000+ / año (ilustrativo)',
      diyEn: 'Internal engineering & ongoing maintenance cost',
      diyEs: 'Costo interno de ingeniería y mantenimiento continuo'
    }
  ];

  function computeRoiModel() {
    const actEl = document.getElementById('roi-actions');
    const sbxEl = document.getElementById('roi-sandbox');
    const voiceEl = document.getElementById('roi-voice');
    const incEl = document.getElementById('roi-incidents');
    const tierEl = document.getElementById('roi-tier');
    const basisEl = document.getElementById('roi-spend-basis');
    const wastePctEl = document.getElementById('roi-waste-pct');
    const realEl = document.getElementById('roi-realization');
    const incWasteEl = document.getElementById('roi-include-waste');
    const incRiskEl = document.getElementById('roi-include-incidents');

    const actionsMo = actEl ? Number(actEl.value) : 120000;
    const sandboxPct = sbxEl ? Number(sbxEl.value) : 20;
    const voicePct = voiceEl ? Number(voiceEl.value) : 15;
    const incidentsYr = incEl ? Number(incEl.value) : 1;
    const tierKey = tierEl ? tierEl.value : 'pro';
    const spendBasis = basisEl ? basisEl.value : 'marginal';
    const incMargEl = document.getElementById('roi-incident-marginal');
    const wastePct = wastePctEl ? Number(wastePctEl.value) : 18;
    const realizationPct = realEl ? Number(realEl.value) : 100;
    const includeWaste = incWasteEl ? incWasteEl.checked : true;
    const includeIncidents = incRiskEl ? incRiskEl.checked : true;

    const avgProdCr = (1 - voicePct / 100) * RATE.CREDITS_STANDARD + (voicePct / 100) * RATE.CREDITS_VOICE;
    const prodMoUsd = actionsMo * avgProdCr * RATE.USD_PER_CREDIT;
    const sbxMoUsd = actionsMo * (sandboxPct / 100) * RATE.CREDITS_SANDBOX * RATE.USD_PER_CREDIT;
    const annualSpendUsd = (prodMoUsd + sbxMoUsd) * 12;

    const marginalFactor = spendBasis === 'prepaid_unused' ? 0 : (spendBasis === 'partial' ? 0.5 : 1.0);
    const marginalAnnualSpendUsd = annualSpendUsd * marginalFactor;

    // Explicit marginal cash exposure required to monetize hypothetical incident risk.
    // Default 'auto' strictly follows direct spend basis (0% under unused prepaid pool).
    const rawIncMargVal = incMargEl ? incMargEl.value : 'auto';
    const incidentMarginalPct = (rawIncMargVal === 'auto' || rawIncMargVal === '')
      ? (spendBasis === 'prepaid_unused' ? 0 : Math.round(marginalFactor * 100))
      : Number(rawIncMargVal);
    const incidentMarginalFactor = Math.max(0, Math.min(1, incidentMarginalPct / 100));

    const realizationFactor = realizationPct / 100;
    const rawWasteSavingsUsd = includeWaste ? Math.round(marginalAnnualSpendUsd * (wastePct / 100)) : 0;
    const directAnnualSavingsUsd = Math.round(rawWasteSavingsUsd * realizationFactor);

    // Non-overlap factor prevents double-counting when both waste reduction and incident avoidance are active.
    const nonOverlapFactor = (includeWaste && includeIncidents && incidentsYr > 0)
      ? Math.max(0, 1 - (wastePct / 100))
      : 1.0;
    const perIncidentUsd = Math.round(Math.max(18000, Math.min(48000, 14000 + prodMoUsd * 1.15)));
    const rawAvoidedRiskUsd = (includeIncidents && incidentsYr > 0) ? (incidentsYr * perIncidentUsd) : 0;
    const nonOverlapRiskExposureUsd = Math.round(rawAvoidedRiskUsd * nonOverlapFactor * realizationFactor);
    const avoidedRiskUsd = Math.round(nonOverlapRiskExposureUsd * incidentMarginalFactor);

    const isEn = state.lang === 'en';
    const tierMap = {
      starter: { name: isEn ? 'MeterWard Starter (1 Org)' : 'MeterWard Starter (1 Org)', shortName: 'MeterWard Starter', cost: RATE.METERWARD_STARTER_ANNUAL_USD },
      pro: { name: isEn ? 'MeterWard Pro Suite' : 'MeterWard Pro Suite', shortName: 'MeterWard Pro Suite', cost: RATE.METERWARD_PRO_ANNUAL_USD },
      si1: { name: isEn ? 'MeterWard SI Partner Entry (1 Client Org)' : 'MeterWard SI Partner Entry (1 Org Cliente)', shortName: 'MeterWard SI Entry (1 Org)', cost: 6600 },
      si: { name: isEn ? 'MeterWard SI 5-Org Pod' : 'MeterWard SI Pod (5 Orgs)', shortName: 'MeterWard SI (5 Orgs)', cost: 42000 }
    };
    const tier = tierMap[tierKey] || tierMap.pro;

    // 1. Direct Cash ROI & Cash Payback — STRICTLY operational cash savings (NEVER inflated by hypothetical incidents)
    const cashGrossBenefitUsd = directAnnualSavingsUsd;
    const netAnnualValueUsd = cashGrossBenefitUsd - tier.cost;
    const netAnnualRoiPct = tier.cost > 0 ? (netAnnualValueUsd / tier.cost) * 100 : 0;
    const grossBenefitRatio = tier.cost > 0 ? cashGrossBenefitUsd / tier.cost : 0;
    const paysBack = cashGrossBenefitUsd > tier.cost;
    const paybackDays = paysBack ? Math.max(1, Math.round((tier.cost / cashGrossBenefitUsd) * 365)) : null;

    // 2. Separate Risk-Adjusted Sensitivity (Hypothetical — includes explicit marginal incident exposure only)
    const grossBenefitUsd = directAnnualSavingsUsd + avoidedRiskUsd;
    const riskAdjustedNetUsd = grossBenefitUsd - tier.cost;
    const riskAdjustedRoiPct = tier.cost > 0 ? (riskAdjustedNetUsd / tier.cost) * 100 : 0;
    const riskAdjustedRatio = tier.cost > 0 ? grossBenefitUsd / tier.cost : 0;

    return {
      actionsMo, sandboxPct, voicePct, incidentsYr, tier, spendBasis, marginalFactor,
      incidentMarginalPct, incidentMarginalFactor, nonOverlapFactor,
      wastePct, realizationPct, includeWaste, includeIncidents,
      annualSpendUsd, marginalAnnualSpendUsd, perIncidentUsd,
      rawWasteSavingsUsd, rawAvoidedRiskUsd, nonOverlapRiskExposureUsd,
      directAnnualSavingsUsd, avoidedRiskUsd, cashGrossBenefitUsd, grossBenefitUsd,
      netAnnualValueUsd, netAnnualRoiPct, grossBenefitRatio, paysBack, paybackDays,
      riskAdjustedNetUsd, riskAdjustedRoiPct, riskAdjustedRatio
    };
  }

  function formatPaybackText(m, isEn) {
    if (!m.paysBack) {
      if (m.spendBasis === 'prepaid_unused' && m.directAnnualSavingsUsd === 0) {
        return isEn
          ? 'Does not pay back in cash (Unused prepaid pool = USD 0 direct cash savings)'
          : 'No se recupera en efectivo (Pool prepago sin usar = USD 0 ahorro directo en efectivo)';
      }
      return isEn
        ? 'Does not pay back in cash at this volume (Annual license exceeds direct cash savings)'
        : 'No se recupera en efectivo a este volumen (La licencia anual supera el ahorro directo en efectivo)';
    }
    return m.paybackDays + (isEn ? ' days (direct cash, Year-1 license)' : ' días (efectivo directo, licencia Año 1)');
  }

  function renderRoiModule() {
    const m = computeRoiModel();
    const elAct = document.getElementById('roi-actions-val');
    if (!elAct) return;
    const isEn = state.lang === 'en';
    elAct.textContent = fmtInt(m.actionsMo) + (isEn ? ' /m' : ' /mes');
    document.getElementById('roi-sandbox-val').textContent = m.sandboxPct + '%';
    document.getElementById('roi-voice-val').textContent = m.voicePct + '%';
    const wpEl = document.getElementById('roi-waste-pct-val');
    if (wpEl) wpEl.textContent = m.wastePct + '%';
    const rlEl = document.getElementById('roi-realization-val');
    if (rlEl) rlEl.textContent = m.realizationPct + '%';

    const isPositive = m.netAnnualValueUsd > 0;
    const netSignPct = m.netAnnualRoiPct > 0 ? '+' : '';
    const riskSignPct = m.riskAdjustedRoiPct > 0 ? '+' : '';
    const netValEl = document.getElementById('roi-net-value');
    const netPctEl = document.getElementById('roi-net-pct');
    const grossRatioEl = document.getElementById('roi-gross-ratio');
    const paybackEl = document.getElementById('roi-payback');
    const paybackSubEl = document.getElementById('roi-payback-sub');
    const directEl = document.getElementById('roi-direct-savings');
    const totalEl = document.getElementById('roi-total-value');
    const cardNet = document.getElementById('roi-card-net');
    const cardPct = document.getElementById('roi-card-pct');

    if (netValEl) {
      netValEl.textContent = fmtUsd(m.netAnnualValueUsd, 0);
      netValEl.className = 'kpi-val mono ' + (isPositive ? 'text-success' : 'text-danger');
    }
    if (cardNet) {
      cardNet.className = 'card kpi-card ' + (isPositive ? 'highlight-safe' : 'highlight-danger');
    }
    if (netPctEl) {
      netPctEl.textContent = netSignPct + m.netAnnualRoiPct.toFixed(1) + '%';
      netPctEl.className = 'kpi-val mono ' + (isPositive ? 'text-success' : 'text-danger');
    }
    if (cardPct) {
      cardPct.className = 'card kpi-card ' + (isPositive ? 'highlight-safe' : 'highlight-danger');
    }
    if (grossRatioEl) {
      grossRatioEl.textContent = (isEn ? 'Direct Cash / License: ' : 'Efectivo Directo / Licencia: ') + m.grossBenefitRatio.toFixed(2) + 'x';
    }
    if (paybackEl) {
      paybackEl.textContent = formatPaybackText(m, isEn);
      paybackEl.className = 'kpi-val-compact mono ' + (m.paysBack ? 'text-brand' : 'text-danger');
    }
    if (paybackSubEl) {
      paybackSubEl.textContent = isEn
        ? 'Direct cash only (excludes hypothetical incidents & impl.)'
        : 'Solo efectivo directo (excluye incidentes hipotéticos e impl.)';
    }
    if (totalEl) {
      totalEl.textContent = fmtUsd(m.riskAdjustedNetUsd, 0) + ' (' + riskSignPct + m.riskAdjustedRoiPct.toFixed(1) + '%)';
      totalEl.className = 'kpi-val-compact mono ' + (m.riskAdjustedNetUsd > 0 ? 'text-brand' : 'text-danger');
    }
    if (directEl) {
      directEl.textContent = (isEn ? 'Direct Cash: ' : 'Efectivo Directo: ') + fmtUsd(m.directAnnualSavingsUsd, 0) + ' • ' + (isEn ? 'Monetized Incident (' + m.incidentMarginalPct + '% marg.): ' : 'Incidente Monetizado (' + m.incidentMarginalPct + '% marg.): ') + fmtUsd(m.avoidedRiskUsd, 0);
    }

    const verdictEl = document.getElementById('roi-executive-verdict');
    const riskNoteEn = (m.includeIncidents && m.incidentsYr > 0)
      ? ' Separate hypothetical incident sensitivity (' + m.incidentsYr + '/yr, non-overlap ' + Math.round(m.nonOverlapFactor * 100) + '%, explicit incident cash exposure ' + m.incidentMarginalPct + '%): ' + fmtUsd(m.avoidedRiskUsd, 0) + ' monetized risk -> combined scenario ' + fmtUsd(m.riskAdjustedNetUsd, 0) + ' (' + riskSignPct + m.riskAdjustedRoiPct.toFixed(1) + '% — stress sensitivity only, NOT cash payback).'
      : '';
    const riskNoteEs = (m.includeIncidents && m.incidentsYr > 0)
      ? ' Sensibilidad hipotética separada por incidentes (' + m.incidentsYr + '/año, ajuste sin solapamiento ' + Math.round(m.nonOverlapFactor * 100) + '%, exposición marginal explícita ' + m.incidentMarginalPct + '%): ' + fmtUsd(m.avoidedRiskUsd, 0) + ' monetizados -> escenario combinado ' + fmtUsd(m.riskAdjustedNetUsd, 0) + ' (' + riskSignPct + m.riskAdjustedRoiPct.toFixed(1) + '% — solo sensibilidad de estrés, NO recuperación en efectivo).'
      : '';

    if (!m.paysBack) {
      verdictEl.className = 'callout callout-danger';
      if (m.spendBasis === 'prepaid_unused' && m.directAnnualSavingsUsd === 0) {
        verdictEl.innerHTML = isEn
          ? '<strong>Zero Direct Cash Savings (Unused Prepaid Credits):</strong> Conserving unused prepaid Flex Credits does not reduce an already-committed Salesforce Order Form invoice (<strong>USD 0 direct cash savings</strong>). At <strong>' + fmtUsd(m.tier.cost, 0) + '/yr</strong>, Direct Cash Net Value is <strong>' + fmtUsd(m.netAnnualValueUsd, 0) + '</strong> (<strong>' + m.netAnnualRoiPct.toFixed(1) + '% Direct Cash ROI</strong>; <strong>Does not pay back in cash</strong>).' + riskNoteEn
          : '<strong>Ahorro Directo en Efectivo USD 0 (Créditos Prepagos Sin Usar):</strong> Ahorrar créditos prepagos no consumidos no reduce una factura Order Form ya comprometida (<strong>USD 0 ahorro directo en efectivo</strong>). Con <strong>' + fmtUsd(m.tier.cost, 0) + '/año</strong>, el Valor Neto Directo es <strong>' + fmtUsd(m.netAnnualValueUsd, 0) + '</strong> (<strong>' + m.netAnnualRoiPct.toFixed(1) + '% ROI Directo</strong>; <strong>No se recupera en efectivo</strong>).' + riskNoteEs;
      } else {
        verdictEl.innerHTML = isEn
          ? '<strong>Negative Direct Cash ROI at This Volume (Does Not Pay Back in Cash):</strong> At <strong>' + fmtUsd(m.annualSpendUsd, 0) + '/yr</strong> projected spend, <strong>' + escapeHtml(m.tier.name) + '</strong> (' + fmtUsd(m.tier.cost, 0) + '/yr) produces <strong>' + fmtUsd(m.netAnnualValueUsd, 0) + ' Direct Cash Net Value</strong> (<strong>' + m.netAnnualRoiPct.toFixed(1) + '% Direct Cash ROI</strong>; <strong>' + m.grossBenefitRatio.toFixed(2) + 'x Direct Cash / License</strong>). Direct operational cash savings do not cover the recurring annual license (excludes implementation effort).' + riskNoteEn
          : '<strong>ROI Directo en Efectivo Negativo a Este Volumen (No Se Recupera en Efectivo):</strong> Con <strong>' + fmtUsd(m.annualSpendUsd, 0) + '/año</strong> de gasto proyectado, <strong>' + escapeHtml(m.tier.name) + '</strong> (' + fmtUsd(m.tier.cost, 0) + '/año) arroja <strong>' + fmtUsd(m.netAnnualValueUsd, 0) + ' de Valor Neto Directo</strong> (<strong>' + m.netAnnualRoiPct.toFixed(1) + '% ROI Directo</strong>; <strong>' + m.grossBenefitRatio.toFixed(2) + 'x Efectivo Directo / Licencia</strong>). El ahorro operativo directo no cubre la licencia anual recurrente (excluye implementación).' + riskNoteEs;
      }
    } else {
      verdictEl.className = 'callout callout-success';
      verdictEl.innerHTML = isEn
        ? '<strong>Positive Direct Cash Sensitivity (Excludes Implementation):</strong> At <strong>' + fmtUsd(m.annualSpendUsd, 0) + '/yr</strong> projected spend (' + Math.round(m.marginalFactor * 100) + '% marginal cash), <strong>' + escapeHtml(m.tier.name) + '</strong> (' + fmtUsd(m.tier.cost, 0) + '/yr) models <strong>' + fmtUsd(m.netAnnualValueUsd, 0) + ' Direct Cash Net Value</strong> (<strong>+' + m.netAnnualRoiPct.toFixed(1) + '% Direct Cash ROI</strong>; Year-1 cash payback ~<strong>' + m.paybackDays + ' days</strong>).' + riskNoteEn
        : '<strong>Sensibilidad Positiva en Efectivo Directo (Excluye Implementación):</strong> Con <strong>' + fmtUsd(m.annualSpendUsd, 0) + '/año</strong> de gasto proyectado (' + Math.round(m.marginalFactor * 100) + '% marginal en efectivo), <strong>' + escapeHtml(m.tier.name) + '</strong> (' + fmtUsd(m.tier.cost, 0) + '/año) modela <strong>' + fmtUsd(m.netAnnualValueUsd, 0) + ' de Valor Neto Directo</strong> (<strong>+' + m.netAnnualRoiPct.toFixed(1) + '% ROI Directo</strong>; recuperación directa Año 1 ~<strong>' + m.paybackDays + ' días</strong>).' + riskNoteEs;
    }

    const breakdownEl = document.getElementById('roi-breakdown-body');
    if (breakdownEl) {
      const basisLabel = m.spendBasis === 'prepaid_unused'
        ? (isEn ? '0% (Unused prepaid credits = USD 0 cash)' : '0% (Créditos prepagos sin usar = USD 0)')
        : (m.spendBasis === 'partial' ? (isEn ? '50% marginal cash / 50% prepaid' : '50% marginal / 50% prepago') : (isEn ? '100% marginal cash / overage' : '100% marginal / overage'));

      breakdownEl.innerHTML = [
        '<div class="roi-breakdown-row"><span>' + (isEn ? 'Projected Annual Flex Spend (List)' : 'Gasto Anual Proyectado (Lista)') + '</span><strong class="mono">' + fmtUsd(m.annualSpendUsd, 0) + '</strong></div>',
        '<div class="roi-breakdown-row"><span>' + (isEn ? 'Direct Marginal Cash Exposure Basis' : 'Base Marginal Directa en Efectivo') + '</span><strong class="mono">' + escapeHtml(basisLabel) + '</strong></div>',
        '<div class="roi-breakdown-row"><span>' + (isEn ? 'Direct Operational Cash Savings (' + (m.includeWaste ? m.wastePct + '% × ' + m.realizationPct + '% real.' : 'OFF') + ')' : 'Ahorro Directo en Efectivo (' + (m.includeWaste ? m.wastePct + '% × ' + m.realizationPct + '% real.' : 'OFF') + ')') + '</span><strong class="mono">' + fmtUsd(m.directAnnualSavingsUsd, 0) + '</strong></div>',
        '<div class="roi-breakdown-row"><span>' + (isEn ? 'Less: Recurring Annual License' : 'Menos: Licencia Anual Recurrente') + '</span><strong class="mono text-danger">' + fmtUsd(-m.tier.cost, 0) + '</strong></div>',
        '<div class="roi-breakdown-row total"><span>' + (isEn ? 'Direct Cash Net Value (Excl. Incidents & Impl.)' : 'Valor Neto Directo en Efectivo (Excl. Incidentes e Impl.)') + '</span><strong class="mono ' + (isPositive ? 'text-success' : 'text-danger') + '">' + fmtUsd(m.netAnnualValueUsd, 0) + ' (' + netSignPct + m.netAnnualRoiPct.toFixed(1) + '%)</strong></div>',
        '<div class="roi-breakdown-row"><span>' + (isEn ? 'Separate Non-Overlap Risk Exposure (' + (m.includeIncidents ? m.incidentsYr + '/yr × ' + Math.round(m.nonOverlapFactor * 100) + '% non-overlap' : 'OFF') + ')' : 'Exposición de Riesgo Sin Solapamiento (' + (m.includeIncidents ? m.incidentsYr + '/año × ' + Math.round(m.nonOverlapFactor * 100) + '% sin solapamiento' : 'OFF') + ')') + '</span><strong class="mono">' + fmtUsd(m.nonOverlapRiskExposureUsd, 0) + '</strong></div>',
        '<div class="roi-breakdown-row"><span>' + (isEn ? 'Monetized Incident Sensitivity (' + m.incidentMarginalPct + '% explicit marginal cash)' : 'Sensibilidad Monetizada de Incidentes (' + m.incidentMarginalPct + '% marginal explícito)') + '</span><strong class="mono">' + fmtUsd(m.avoidedRiskUsd, 0) + '</strong></div>',
        '<div class="roi-breakdown-row total"><span>' + (isEn ? 'Risk-Adjusted Combined Scenario (Hypothetical, Not Cash Payback)' : 'Escenario Combinado Ajustado por Riesgo (Hipotético, No Recuperación)') + '</span><strong class="mono ' + (m.riskAdjustedNetUsd > 0 ? 'text-brand' : 'text-danger') + '">' + fmtUsd(m.riskAdjustedNetUsd, 0) + ' (' + riskSignPct + m.riskAdjustedRoiPct.toFixed(1) + '%)</strong></div>'
      ].join('');
    }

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
    const netSignPct = m.netAnnualRoiPct > 0 ? '+' : '';
    const riskSignPct = m.riskAdjustedRoiPct > 0 ? '+' : '';
    const paybackText = formatPaybackText(m, isEn);
    return [
      '<div class="paper-illustrative-banner mono">' + (isEn
        ? 'ILLUSTRATIVE SIMULATION OUTPUT — Modeled Assumptions Only (Direct Cash ROI Separated From Hypothetical Risk Sensitivity; Excludes Implementation Effort)'
        : 'SALIDA DE SIMULACIÓN ILUSTRATIVA — Solo Supuestos Modelados (ROI Directo en Efectivo Separado de la Sensibilidad Hipotética de Riesgo; Excluye Implementación)') + '</div>',
      '<div class="paper-header">',
      '  <div>',
      '    <div class="mono" style="font-size:11px;color:#0159A3;font-weight:700;">' + (isEn ? 'METERWARD FINOPS GUARD v2.5.1-rc1 • ILLUSTRATIVE CFO SENSITIVITY MEMO' : 'METERWARD FINOPS GUARD v2.5.1-rc1 • MEMO CFO ILUSTRATIVO DE SENSIBILIDAD') + '</div>',
      '    <h2 style="margin:4px 0 2px;font-size:20px;">' + (isEn ? 'Illustrative Sensitivity Case: Agentforce &amp; Data 360 FinOps Controls' : 'Caso Ilustrativo de Sensibilidad: Controles FinOps para Agentforce y Data 360') + '</h2>',
      '    <div style="font-size:12px;color:#475569;">' + (isEn ? 'Zero-Egress Core (0 Outbound HTTP Callouts in Apex/LWC; AppExchange Security Review Scope Pending) • Guided Setup + Prebuilt Subflow' : 'Núcleo Zero-Egress (0 Callouts HTTP Salientes en Apex/LWC; Alcance AppExchange Security Review Pendiente) • Configuración Guiada + Subflow Preconstruido') + '</div>',
      '  </div>',
      '  <div class="mono paper-header-meta">',
      '    <div><strong>' + (isEn ? 'Date:' : 'Fecha:') + '</strong> ' + today + '</div>',
      '    <div><strong>' + (isEn ? 'Plan:' : 'Plan:') + '</strong> ' + escapeHtml(m.tier.shortName) + '</div>',
      '    <div><strong>' + (isEn ? 'Annual Fee:' : 'Tarifa Anual:') + '</strong> ' + fmtUsd(m.tier.cost, 0) + '</div>',
      '  </div>',
      '</div>',
      '<div class="paper-summary-grid">',
      '  <div class="paper-metric"><span>' + (isEn ? 'Direct Cash Net Value (Excl. Incidents)' : 'Valor Neto Directo en Efectivo (Excl. Incidentes)') + '</span><strong class="mono">' + fmtUsd(m.netAnnualValueUsd, 0) + '</strong></div>',
      '  <div class="paper-metric"><span>' + (isEn ? 'Direct Cash ROI / Risk Sensitivity' : 'ROI Efectivo Directo / Sensibilidad Riesgo') + '</span><strong class="mono">' + netSignPct + m.netAnnualRoiPct.toFixed(1) + '% / ' + riskSignPct + m.riskAdjustedRoiPct.toFixed(1) + '%</strong></div>',
      '  <div class="paper-metric"><span>' + (isEn ? 'Direct Cash Payback' : 'Recuperación en Efectivo Directo') + '</span><strong class="mono" style="font-size:13px;">' + escapeHtml(paybackText) + '</strong></div>',
      '</div>',
      '<h4>1. ' + (isEn ? 'Direct Cash ROI vs. Separate Hypothetical Risk Sensitivity' : 'ROI Directo en Efectivo vs. Sensibilidad Hipotética de Riesgo Separada') + '</h4>',
      '<table><thead><tr><th>' + (isEn ? 'Metric' : 'Métrica') + '</th><th>' + (isEn ? 'Annual Value (USD)' : 'Valor Anual (USD)') + '</th><th>' + (isEn ? 'Modeled Basis' : 'Base Modelada') + '</th></tr></thead><tbody>',
      '<tr><td>' + (isEn ? 'Projected Salesforce Flex Credits Spend (List)' : 'Gasto Proyectado en Flex Credits (Tarifario Lista)') + '</td><td class="mono">' + fmtUsd(m.annualSpendUsd, 0) + '</td><td>' + fmtInt(m.actionsMo) + (isEn ? ' Prod actions/mo + ' : ' acciones Prod/mes + ') + m.sandboxPct + '% Sandbox (16 cr) • ' + Math.round(m.marginalFactor * 100) + '% ' + (isEn ? 'marginal cash' : 'marginal en efectivo') + '</td></tr>',
      '<tr><td>' + (isEn ? 'Direct Operational Cash Savings' : 'Ahorro Operativo Directo en Efectivo') + '</td><td class="mono"><strong>' + fmtUsd(m.directAnnualSavingsUsd, 0) + '</strong></td><td>' + (m.includeWaste ? (isEn ? m.wastePct + '% × ' + Math.round(m.marginalFactor * 100) + '% marginal × ' + m.realizationPct + '% realization' : m.wastePct + '% × ' + Math.round(m.marginalFactor * 100) + '% marginal × ' + m.realizationPct + '% realización') : (isEn ? 'Excluded by user toggle' : 'Excluido por usuario')) + '</td></tr>',
      '<tr><td>' + (isEn ? 'Less: MeterWard Annual License Fee' : 'Menos: Licencia Anual Recurrente MeterWard') + '</td><td class="mono">' + fmtUsd(-m.tier.cost, 0) + '</td><td>' + escapeHtml(m.tier.name) + '</td></tr>',
      '<tr><td><strong>' + (isEn ? 'Direct Cash Net Value / Direct Cash ROI' : 'Valor Neto Directo / ROI Directo en Efectivo') + '</strong></td><td class="mono"><strong>' + fmtUsd(m.netAnnualValueUsd, 0) + '</strong></td><td><strong>' + netSignPct + m.netAnnualRoiPct.toFixed(1) + '%</strong> (' + (isEn ? 'direct cash only; excludes incidents &amp; implementation' : 'solo efectivo directo; excluye incidentes e implementación') + ')</td></tr>',
      '<tr><td>' + (isEn ? 'Separate Hypothetical Incident Sensitivity (' + m.incidentsYr + '/yr)' : 'Sensibilidad Hipotética Separada por Incidentes (' + m.incidentsYr + '/año)') + '</td><td class="mono"><strong>' + fmtUsd(m.avoidedRiskUsd, 0) + '</strong></td><td>' + (m.includeIncidents && m.incidentsYr > 0 ? (isEn ? Math.round(m.nonOverlapFactor * 100) + '% non-overlap × ' + m.realizationPct + '% realization × ' + m.incidentMarginalPct + '% explicit marginal cash (stress sensitivity, not guaranteed cap)' : Math.round(m.nonOverlapFactor * 100) + '% sin solapamiento × ' + m.realizationPct + '% realización × ' + m.incidentMarginalPct + '% exposición marginal explícita (sensibilidad de estrés, sin tope garantizado)') : (isEn ? 'None included' : 'Ninguno incluido')) + '</td></tr>',
      '<tr><td><strong>' + (isEn ? 'Risk-Adjusted Combined Scenario (Non-Guaranteed)' : 'Escenario Combinado Ajustado por Riesgo (No Garantizado)') + '</strong></td><td class="mono"><strong>' + fmtUsd(m.riskAdjustedNetUsd, 0) + '</strong></td><td><strong>' + riskSignPct + m.riskAdjustedRoiPct.toFixed(1) + '%</strong> (' + (isEn ? 'combined sensitivity only; NOT cash payback' : 'solo sensibilidad combinada; NO recuperación en efectivo') + ')</td></tr>',
      '</tbody></table>',
      '<h4>2. ' + (isEn ? 'Architecture &amp; Security Scope Disclosure' : 'Divulgación de Arquitectura y Alcance de Seguridad') + '</h4>',
      '<p style="font-size:12px;line-height:1.6;color:#334155;">' + (isEn
        ? 'MeterWard v2.5.1-rc1 is designed as a Salesforce 2GP Managed Package with a <strong>Zero-Egress Core (0 Outbound HTTP Callouts in Apex/LWC; AppExchange Security Review Scope Pending)</strong>, zero Remote Site Settings, and zero outbound Named Credentials. Standard Salesforce Bell/Email notifications, user-initiated CSV/PDF downloads, and local MIT CLI runs operate within customer boundaries. Guided Setup + Prebuilt Subflow (<code>MeterWard_Budget_Check_Subflow</code>) pairs with Observe-Only post-install defaults and a 15-minute Watchdog cron cadence (polling cadence, NOT guaranteed detection latency). All timings and savings above are modeled assumptions requiring live org benchmarks.'
        : 'MeterWard v2.5.1-rc1 está diseñado como Paquete Administrado Salesforce 2GP con un <strong>Núcleo Zero-Egress (0 Callouts HTTP Salientes en Apex/LWC; Alcance AppExchange Security Review Pendiente)</strong>, cero Remote Site Settings y cero Named Credentials salientes. Las notificaciones internas de Salesforce, descargas locales CSV/PDF y ejecuciones del CLI MIT operan en el perímetro del cliente. La Configuración Guiada + Subflow Preconstruido (<code>MeterWard_Budget_Check_Subflow</code>) se complementa con valores Observe-Only y cadencia cron Watchdog de 15 minutos (cadencia de sondeo, NO latencia garantizada). Todos los tiempos y ahorros son supuestos modelados que requieren benchmarks en org real.') + '</p>'
    ].join('');
  }

  function openCfoApprovalMemo(triggerEl) {
    state.activeReportMode = 'memo';
    document.getElementById('modal-dispute-badge').textContent = t('memoBadge');
    document.getElementById('modal-dispute-title').textContent = t('memoModalTitle');
    document.getElementById('dispute-btn-csv-modal').classList.add('hidden');
    document.getElementById('dispute-report-content').innerHTML = renderCfoApprovalMemoHtml();
    openModal('modal-dispute', triggerEl);
  }

  const TOUR_STEPS = [
    {
      tab: 'sim',
      titleEn: '1. Transparent Bill-Shock Stress Model',
      titleEs: '1. Modelo Transparente de Estrés Bill-Shock',
      descEn: 'Compare passive arrears overages against an exact threshold cap (with configurable in-flight batch window and visible fan-out formula).',
      descEs: 'Compara overages en mora contra un tope exacto en umbral (con ventana en vuelo configurable y fórmula visible).',
      action: function () { applySimPreset('cxi', 38); }
    },
    {
      tab: 'lab',
      titleEn: '2. Honest 3-Layer Modeling + Telemetry Lag Bounds',
      titleEs: '2. Modelado Honesto 3 Capas + Límites de Rezago',
      descEn: 'Test how 15m Watchdog cron cadence interacts with Digital Wallet telemetry lag (15m / 1h / 2h / 3h). All timings require live org benchmarks.',
      descEs: 'Prueba cómo interactúa la cadencia cron 15m del Watchdog con el rezago de telemetría (15m / 1h / 2h / 3h). Todos los tiempos requieren benchmark real.',
      action: function () { injectLabSpike(); }
    },
    {
      tab: 'cicd',
      titleEn: '3. Pre-Deploy CI/CD Diff & Shared-Pool Sandbox Estimator',
      titleEs: '3. Diff CI/CD Pre-Deploy y Estimador de Pool Compartido Sandbox',
      descEn: 'Flag unfiltered DML-to-AI fan-out risks and shared-pool Sandbox usage (16 cr/action without native Sandbox sub-quotas) inside Pull Requests.',
      descEs: 'Detecta riesgos de fan-out DML-a-IA sin filtro y consumo Sandbox en pool compartido (16 cr/acción sin sub-cuotas nativas) en Pull Requests.',
      action: function () { applyPrPreset('pr418'); }
    },
    {
      tab: 'cfo',
      titleEn: '4. Estimated Allocation CSV & Illustrative Variance Preview',
      titleEs: '4. CSV de Reparto Estimado y Vista de Posibles Variaciones',
      descEn: 'Model cost-center allocation estimates and review illustrative potential billing variances clearly labeled for human contractual verification.',
      descEs: 'Modela repartos estimados por centro de costos y revisa posibles variaciones ilustrativas etiquetadas para conciliación contractual humana.',
      action: function () { renderCfoTable(); renderAnomalies(); }
    },
    {
      tab: 'roi',
      titleEn: '5. Honest CFO ROI Sensitivity (Including Negative ROI)',
      titleEs: '5. Sensibilidad ROI CFO Honesta (Incluyendo ROI Negativo)',
      descEn: 'Test low-volume negative ROI, zero marginal cash savings on unused prepaid credits, and overlap realization transparently.',
      descEs: 'Prueba ROI negativo en bajo volumen, ahorro marginal USD 0 en créditos prepagos sin usar y factor de solapamiento con total transparencia.',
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
     MODAL: CANONICAL SYNTHETIC SAMPLE & MIT CREDIT LEAK SCANNER (NO FAKE TERMINAL)
     ========================================================================== */
  function syncScannerCodeSnippets() {
    const cliEl = document.getElementById('scanner-cli-code');
    const apexEl = document.getElementById('scanner-apex-code');
    const isEn = state.lang === 'en';
    if (cliEl) {
      cliEl.textContent = isEn
        ? [
          '# 1. Load deterministic synthetic sample (exact parity with web simulator):',
          'node scripts/sf-credit-leak-scanner.mjs --demo',
          '',
          '# 2. Audit your local SFDX repository (100% offline; empty dir -> NO_DATA):',
          'node scripts/sf-credit-leak-scanner.mjs --project-dir ./force-app',
          '',
          '# 3. Read-only scan via official Salesforce CLI (zero DML):',
          'node scripts/sf-credit-leak-scanner.mjs --target-org prod-readonly'
        ].join('\n')
        : [
          '# 1. Cargar muestra sintética determinista (paridad exacta con el simulador web):',
          'node scripts/sf-credit-leak-scanner.mjs --demo',
          '',
          '# 2. Auditar tu repositorio SFDX local (100% offline; carpeta vacía -> NO_DATA):',
          'node scripts/sf-credit-leak-scanner.mjs --project-dir ./force-app',
          '',
          '# 3. Escaneo solo lectura vía Salesforce CLI oficial (cero DML):',
          'node scripts/sf-credit-leak-scanner.mjs --target-org prod-readonly'
        ].join('\n');
    }
    if (apexEl) {
      apexEl.textContent = isEn
        ? [
          '// FinOpsLeakInspector.apex — Read-Only (0 DML, 0 Callouts; per-resource coverage check)',
          'if (Schema.getGlobalDescribe().containsKey(\'BotVersion\')) {',
          '    List<SObject> activeBots = Database.query(',
          '        \'SELECT Id, Status FROM BotVersion WHERE Status = \\\'Active\\\' WITH USER_MODE LIMIT 200\'',
          '    );',
          '    System.debug(\'ACTIVE_BOTS_UNWRAPPED_CHECK=\' + activeBots.size());',
          '} else {',
          '    System.debug(\'BOTVERSION_NOT_PROVISIONED_IN_ORG\');',
          '}',
          '// Inspect Flows & TenantConsumptionAlert via scripts/FinOpsLeakInspector.apex'
        ].join('\n')
        : [
          '// FinOpsLeakInspector.apex — Solo Lectura (0 DML, 0 Callouts; cobertura por recurso)',
          'if (Schema.getGlobalDescribe().containsKey(\'BotVersion\')) {',
          '    List<SObject> activeBots = Database.query(',
          '        \'SELECT Id, Status FROM BotVersion WHERE Status = \\\'Active\\\' WITH USER_MODE LIMIT 200\'',
          '    );',
          '    System.debug(\'ACTIVE_BOTS_UNWRAPPED_CHECK=\' + activeBots.size());',
          '} else {',
          '    System.debug(\'BOTVERSION_NOT_PROVISIONED_IN_ORG\');',
          '}',
          '// Inspecciona Flows y TenantConsumptionAlert vía scripts/FinOpsLeakInspector.apex'
        ].join('\n');
    }
  }

  function downloadCanonicalSampleJson() {
    const jsonText = `${JSON.stringify(CANONICAL_DEMO_SNAPSHOT, null, 2)}\n`;
    downloadBlob('shared-demo-snapshot.json', jsonText, 'application/json;charset=utf-8;');
    showToast(state.lang === 'en'
      ? 'Downloaded canonical shared-demo-snapshot.json (SYNTHETIC_DEMO_ILLUSTRATIVE).'
      : 'Descargado shared-demo-snapshot.json canónico (SYNTHETIC_DEMO_ILLUSTRATIVE).');
  }

  function renderCanonicalSamplePanel() {
    const panel = document.getElementById('scanner-sample-panel');
    if (!panel) return;
    const isEn = state.lang === 'en';
    const snap = CANONICAL_DEMO_SNAPSHOT;
    const a = snap.analysis;
    const inv = snap.inventory;

    const findingsRows = a.findings.map(function (f) {
      const sevCls = f.severity.indexOf('P0') === 0 ? 'badge-danger' : 'badge-amber';
      return '<tr>' +
        '<td class="mono"><strong>' + escapeHtml(f.id) + '</strong></td>' +
        '<td><span class="badge ' + sevCls + ' mono">' + escapeHtml(f.severity) + '</span></td>' +
        '<td><strong>' + escapeHtml(f.category) + '</strong><br><small class="text-muted">' + escapeHtml(f.title) + '</small></td>' +
        '<td class="num mono">' + fmtInt(f.estimatedMonthlyCredits) + ' cr</td>' +
        '<td class="num mono"><strong>' + fmtUsd(f.estimatedMonthlyLeakUsd, 0) + '/m</strong></td>' +
        '</tr>';
    }).join('');

    panel.classList.remove('hidden');
    panel.innerHTML = [
      '<div class="illustrative-ribbon">',
      '  <span class="badge badge-amber mono">' + (isEn ? 'SYNTHETIC ILLUSTRATIVE SAMPLE — Not Live Customer Org Data' : 'MUESTRA SINTÉTICA ILUSTRATIVA — No Son Datos Reales de un Cliente') + '</span>',
      '  <span class="mono" style="font-size:11px;">' + escapeHtml(snap.datasetId) + ' &bull; ' + escapeHtml(snap.rateCardStatus) + '</span>',
      '</div>',
      '<div class="sample-provenance mono">',
      '  <span><strong>' + (isEn ? 'Target:' : 'Objetivo:') + '</strong> ' + escapeHtml(inv.targetLabel) + '</span>',
      '  <span><strong>' + (isEn ? 'Rate Card Date:' : 'Fecha Tarifario:') + '</strong> ' + escapeHtml(snap.rateCard.effectiveDate) + ' (USD 0.005/cr list)</span>',
      '  <span><strong>' + (isEn ? 'Percentile:' : 'Percentil:') + '</strong> N/A (' + (isEn ? 'not fabricated' : 'no fabricado') + ')</span>',
      '</div>',
      '<div class="sample-kpi-grid">',
      '  <div class="kpi-box highlight-danger"><span class="kpi-label">' + (isEn ? 'Synthetic Risk Score' : 'Puntaje Riesgo Sintético') + '</span><strong class="kpi-val mono text-danger">' + a.riskScore + ' / 100</strong><small class="kpi-sub-note mono">' + escapeHtml(a.riskTier) + '</small></div>',
      '  <div class="kpi-box highlight-amber"><span class="kpi-label">' + (isEn ? 'Modeled Monthly Leak' : 'Fuga Mensual Modelada') + '</span><strong class="kpi-val mono">' + fmtUsd(a.estimatedMonthlyLeakUsd, 0) + '/mo</strong><small class="kpi-sub-note mono">' + fmtInt(a.estimatedMonthlyCredits) + ' cr/mo</small></div>',
      '  <div class="kpi-box"><span class="kpi-label">' + (isEn ? 'Annualized List Estimate' : 'Estimación Anual Lista') + '</span><strong class="kpi-val mono">' + fmtUsd(a.estimatedAnnualizedWasteUsd, 0) + '/yr</strong><small class="kpi-sub-note mono">P95 Stress: ' + fmtUsd(a.runawayIncidentP95Usd, 0) + '</small></div>',
      '  <div class="kpi-box"><span class="kpi-label">' + (isEn ? 'Canonical Findings' : 'Hallazgos Canónicos') + '</span><strong class="kpi-val mono">' + a.findings.length + '</strong><small class="kpi-sub-note mono">' + a.counts.critical + ' P0 • ' + a.counts.high + ' P1</small></div>',
      '</div>',
      '<div class="table-scroll"><table class="data-table"><thead><tr>',
      '  <th>ID</th><th>' + (isEn ? 'Severity' : 'Severidad') + '</th><th>' + (isEn ? 'Finding (Exact Parity with CLI --demo)' : 'Hallazgo (Paridad Exacta con CLI --demo)') + '</th><th class="num">' + (isEn ? 'Credits/mo' : 'Créditos/mes') + '</th><th class="num">' + (isEn ? 'List Est.' : 'Est. Lista') + '</th>',
      '</tr></thead><tbody>' + findingsRows + '</tbody></table></div>',
      '<div class="sample-provenance">',
      '  <span>' + (isEn ? 'Exact 1:1 parity with' : 'Paridad exacta 1:1 con') + ' <a class="external-link mono" href="' + CANONICAL_CLI_LINKS.scriptUrl + '" target="_blank" rel="noopener noreferrer">sf-credit-leak-scanner.mjs --demo</a> &bull; <a class="external-link mono" href="' + CANONICAL_CLI_LINKS.licenseUrl + '" target="_blank" rel="noopener noreferrer">LICENSE-MIT-CLI.txt</a></span>',
      '  <span class="mono">' + escapeHtml(snap.estimateDisclaimer) + '</span>',
      '</div>'
    ].join('');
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
    const samplePanel = document.getElementById('scanner-sample-panel');
    if (samplePanel && !samplePanel.classList.contains('hidden')) {
      renderCanonicalSamplePanel();
    }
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
    hideSfAlertToast();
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
    ['sim-agents', 'sim-actions', 'sim-voice', 'sim-sandbox', 'sim-pool', 'sim-cap', 'sim-inflight', 'sim-trap10x'].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      const onSimChange = function () {
        syncSimReadouts();
        recomputeSimUpToCurrentHour();
      };
      el.addEventListener('input', onSimChange);
      el.addEventListener('change', onSimChange);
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
        const lagEl = document.getElementById('lab-telemetry-lag');
        if (lagEl && cfg.defaultLagSec) lagEl.value = String(cfg.defaultLagSec);
        resetLab();
      });
    });
    document.getElementById('lab-rate').addEventListener('input', function (e) {
      document.getElementById('lab-rate-val').textContent = e.target.value + ' /s';
      recomputeLabIfActive();
    });
    ['lab-action-type', 'lab-telemetry-lag'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', recomputeLabIfActive);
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
    document.getElementById('cfo-btn-open-report').addEventListener('click', function (e) { openForensicDisputeModal(e.currentTarget); });

    // Modals: Scanner & Dispute/Memo
    function openScannerModal(e) {
      syncScannerCodeSnippets();
      openModal('modal-scanner', e && e.currentTarget);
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
        if (!openOverlay.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // Scanner Modal internal tabs (click + keyboard), copy & canonical sample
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
      const cliText = document.getElementById('scanner-cli-code')?.textContent || 'node scripts/sf-credit-leak-scanner.mjs --demo';
      copyText(cliText.trim(), state.lang === 'en' ? 'CLI commands copied!' : 'Comandos CLI copiados.');
    });
    document.getElementById('scanner-btn-copy-apex').addEventListener('click', function () {
      copyText(document.getElementById('scanner-apex-code').textContent, state.lang === 'en' ? 'Apex snippet copied!' : 'Snippet Apex copiado.');
    });
    document.getElementById('scanner-btn-run-demo').addEventListener('click', renderCanonicalSamplePanel);
    const dlSampleBtn = document.getElementById('scanner-btn-download-json');
    if (dlSampleBtn) dlSampleBtn.addEventListener('click', downloadCanonicalSampleJson);

    // Tab 5: Honest CFO ROI Calculator + Guided Executive Tour
    ['roi-actions', 'roi-sandbox', 'roi-voice', 'roi-incidents', 'roi-tier', 'roi-spend-basis', 'roi-incident-marginal', 'roi-waste-pct', 'roi-realization', 'roi-include-waste', 'roi-include-incidents'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', renderRoiModule);
        el.addEventListener('change', renderRoiModule);
      }
    });
    const memoBtn = document.getElementById('roi-btn-export-memo');
    if (memoBtn) memoBtn.addEventListener('click', function (e) { openCfoApprovalMemo(e.currentTarget); });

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
