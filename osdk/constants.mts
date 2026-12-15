export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7126" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-712-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.plumbingpracticeisco7126" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7126" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Plumbing Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent licensed plumber operating a pipe-inspection crawler robot under a Plumbing Governor, covering work orders, robot dispatch, pressure diagnostics, and safety sign-o" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/plumbing-practice-isco-7126-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkOrder": "entityId",
  "RobotDispatch": "entityId",
  "PressureDiagnostic": "entityId",
  "SafetySignOff": "entityId",
  "ServiceRecord": "entityId",
  "GovernorGate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-work-order": {
    "objectType": "WorkOrder",
    "primaryKey": "entityId"
  },
  "dispatch-crawler-robot": {
    "objectType": "RobotDispatch",
    "primaryKey": "entityId"
  },
  "record-pressure-diagnostic": {
    "objectType": "PressureDiagnostic",
    "primaryKey": "entityId"
  },
  "grant-safety-sign-off": {
    "objectType": "SafetySignOff",
    "primaryKey": "entityId"
  },
  "complete-service-record": {
    "objectType": "ServiceRecord",
    "primaryKey": "entityId"
  },
  "apply-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
