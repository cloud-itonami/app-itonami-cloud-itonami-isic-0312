export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0312" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-031-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.freshwaterfishingfleetops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0312" as const;
export const ONTOLOGY_DISPLAY_NAME = "Freshwater Fishing Fleet Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for inland fishing-fleet back-office coordination covering catch-record logging, vessel maintenance scheduling, safety concern escalation, and supply ordering for ISIC Rev.5 0312 freshwater f" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/freshwater-fishing-fleet-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CatchRecord": "entityId",
  "Vessel": "entityId",
  "MaintenanceOrder": "entityId",
  "SafetyConcern": "entityId",
  "SupplyOrder": "entityId",
  "FleetOperator": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-catch-record": {
    "objectType": "CatchRecord",
    "primaryKey": "entityId"
  },
  "propose-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "escalate-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "complete-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
