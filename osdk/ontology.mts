import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1312 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWeavingBatch = defineObject({
  apiName: "WeavingBatch",
  displayName: "Weaving Batch",
  pluralDisplayName: "Weaving Batchs",
  description: "A production batch of woven fabric tracked through the plant from warp loading to completion logging.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    fabricType: str(),
    warpCount: int(),
    weftDensity: dbl(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoomEquipment = defineObject({
  apiName: "LoomEquipment",
  displayName: "Loom Equipment",
  pluralDisplayName: "Loom Equipments",
  description: "A physical loom unit on the weaving plant floor, tracked for maintenance, calibration, and operational status.",
  primaryKeyPropertyApiName: "loomId",
  titlePropertyApiName: "loomId",
  implementsInterfaces: interfaceMapping,
  properties: {
    loomId: str(),
    loomModel: str(),
    warpTensionSetting: dbl(),
    shuttleSpeedRpm: int(),
    lastCalibratedAt: ts(),
    isOperational: bool(),
    maintenanceDueAt: ts(),
    batchId: str(),
    facilityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityInspection = defineObject({
  apiName: "QualityInspection",
  displayName: "Quality Inspection",
  pluralDisplayName: "Quality Inspections",
  description: "A quality inspection record for a weaving batch, capturing defect findings and disposition.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    defectType: str(),
    defectCount: int(),
    confidenceScore: dbl(),
    requiresEscalation: bool(),
    inspectedAt: ts(),
    disposition: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceProposal = defineObject({
  apiName: "ComplianceProposal",
  displayName: "Compliance Proposal",
  pluralDisplayName: "Compliance Proposals",
  description: "An autonomous proposal submitted by the plant operations actor for governor review and potential human sign-off.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposalType: str(),
    confidenceScore: dbl(),
    citedStandard: str(),
    isHardViolation: bool(),
    isSoftViolation: bool(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantFacility = defineObject({
  apiName: "PlantFacility",
  displayName: "Plant Facility",
  pluralDisplayName: "Plant Facilitys",
  description: "A physical textile weaving plant facility containing loom equipment and production lines.",
  primaryKeyPropertyApiName: "facilityId",
  titlePropertyApiName: "facilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    facilityId: str(),
    facilityName: str(),
    locationRegion: str(),
    loomCapacity: int(),
    isVerified: bool(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorRule = defineObject({
  apiName: "GovernorRule",
  displayName: "Governor Rule",
  pluralDisplayName: "Governor Rules",
  description: "A compliance rule in the governor layer that evaluates proposals for hard or soft violations.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleName: str(),
    severity: str(),
    isOverrideable: bool(),
    description: str(),
    isActive: bool(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchProducedOnLoom = defineLink({
  apiName: "batchProducedOnLoom",
  one: {
    object: objWeavingBatch,
    metadata: {
      apiName: "producedBatches",
      displayName: "producedBatches",
      pluralDisplayName: "producedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoomEquipment,
    metadata: {
      apiName: "loomUsed",
      displayName: "loomUsed",
      pluralDisplayName: "loomUsed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchInspected = defineLink({
  apiName: "batchInspected",
  one: {
    object: objWeavingBatch,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityInspection,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkProposalReferencesBatch = defineLink({
  apiName: "proposalReferencesBatch",
  one: {
    object: objComplianceProposal,
    metadata: {
      apiName: "referencingProposals",
      displayName: "referencingProposals",
      pluralDisplayName: "referencingProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeavingBatch,
    metadata: {
      apiName: "referencedBatch",
      displayName: "referencedBatch",
      pluralDisplayName: "referencedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkFacilityHousesLoom = defineLink({
  apiName: "facilityHousesLoom",
  one: {
    object: objPlantFacility,
    metadata: {
      apiName: "housedLooms",
      displayName: "housedLooms",
      pluralDisplayName: "housedLooms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoomEquipment,
    metadata: {
      apiName: "hostingFacility",
      displayName: "hostingFacility",
      pluralDisplayName: "hostingFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "facilityId",
});

export const linkProposalEvaluatedByRule = defineLink({
  apiName: "proposalEvaluatedByRule",
  one: {
    object: objComplianceProposal,
    metadata: {
      apiName: "evaluatingRules",
      displayName: "evaluatingRules",
      pluralDisplayName: "evaluatingRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorRule,
    metadata: {
      apiName: "evaluatedProposals",
      displayName: "evaluatedProposals",
      pluralDisplayName: "evaluatedProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const actionLogWeavingBatch = defineCreateObjectAction({
  objectType: objWeavingBatch,
  apiName: "log-weaving-batch",
  displayName: "Log Weaving Batch",
  description: "Records the completion of a fabric weaving batch, updating status and completion timestamp. High-stakes batches require human approval per governor soft-violation rule.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    fabricType: reqStr(),
    warpCount: reqInt(),
    weftDensity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagQualityDefect = defineCreateObjectAction({
  objectType: objQualityInspection,
  apiName: "flag-quality-defect",
  displayName: "Flag Quality Defect",
  description: "Flags a quality defect on a weaving batch inspection record. All quality defects escalate to human review per governor hard-violation rule.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    defectType: reqStr(),
    defectCount: reqInt(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitComplianceProposal = defineCreateObjectAction({
  objectType: objComplianceProposal,
  apiName: "submit-compliance-proposal",
  displayName: "Submit Compliance Proposal",
  description: "Submits an autonomous operations proposal for governor evaluation. The proposal must cite official regulatory standards per the spec-basis hard-violation rule.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposalType: reqStr(),
    confidenceScore: reqDbl(),
    citedStandard: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveProposalReview = defineCreateObjectAction({
  objectType: objComplianceProposal,
  apiName: "approve-proposal-review",
  displayName: "Approve Proposal Review",
  description: "Human authority approves a pending compliance proposal that was escalated due to soft violations or low confidence.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposalType: reqStr(),
    confidenceScore: reqDbl(),
    citedStandard: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyPlantFacility = defineCreateObjectAction({
  objectType: objPlantFacility,
  apiName: "verify-plant-facility",
  displayName: "Verify Plant Facility",
  description: "Performs pre-verification of a plant facility for operations. Required before any batch or loom operations can proceed per governor hard-violation rule.",
  status: "active",
  parameterConfiguration: {
    facilityId: reqStr(),
    facilityName: reqStr(),
    locationRegion: reqStr(),
    loomCapacity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
