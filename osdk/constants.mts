export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1312" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-131-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.textileweavingplantops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1312" as const;
export const ONTOLOGY_DISPLAY_NAME = "Textile Weaving Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for autonomous fabric production plant operations covering weaving batches, loom equipment, quality inspection, and compliance proposals under ISIC 1312 textile weaving standards." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/textile-weaving-plant-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WeavingBatch": "batchId",
  "LoomEquipment": "loomId",
  "QualityInspection": "inspectionId",
  "ComplianceProposal": "proposalId",
  "PlantFacility": "facilityId",
  "GovernorRule": "ruleId"
} as const;
export const ACTION_BINDINGS = {
  "log-weaving-batch": {
    "objectType": "WeavingBatch",
    "primaryKey": "batchId"
  },
  "flag-quality-defect": {
    "objectType": "QualityInspection",
    "primaryKey": "inspectionId"
  },
  "submit-compliance-proposal": {
    "objectType": "ComplianceProposal",
    "primaryKey": "proposalId"
  },
  "approve-proposal-review": {
    "objectType": "ComplianceProposal",
    "primaryKey": "proposalId"
  },
  "verify-plant-facility": {
    "objectType": "PlantFacility",
    "primaryKey": "facilityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
