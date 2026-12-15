import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitComplianceProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    citedStandard: {
      displayName: 'CitedStandard';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHardViolation: {
      displayName: 'IsHardViolation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isSoftViolation: {
      displayName: 'IsSoftViolation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalType: {
      displayName: 'ProposalType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submits an autonomous operations proposal for governor evaluation. The proposal must cite official regulatory standards per the spec-basis hard-violation rule.
   */
  export interface Params {
    readonly citedStandard: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHardViolation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isSoftViolation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly proposalType: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits an autonomous operations proposal for governor evaluation. The proposal must cite official regulatory standards per the spec-basis hard-violation rule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitComplianceProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitComplianceProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits an autonomous operations proposal for governor evaluation. The proposal must cite official regulatory standards per the spec-basis hard-violation rule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} citedStandard
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHardViolation]
 * @param {ActionParam.PrimitiveType<"boolean">} [isSoftViolation]
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"string">} proposalType
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitComplianceProposal extends ActionDefinition<submitComplianceProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitComplianceProposal';
    description: 'Submits an autonomous operations proposal for governor evaluation. The proposal must cite official regulatory standards per the spec-basis hard-violation rule.';
    displayName: 'Submit Compliance Proposal';
    modifiedEntities: {
      ComplianceProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitComplianceProposal.ParamsDefinition;
    rid: 'ri.action.submit-compliance-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-compliance-proposal';

    signatures: submitComplianceProposal.Signatures;
  };
  apiName: 'submitComplianceProposal';
  type: 'action';
  unsanitizedApiName: 'submit-compliance-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitComplianceProposal: submitComplianceProposal = {
  apiName: 'submitComplianceProposal',
  type: 'action',
  unsanitizedApiName: 'submit-compliance-proposal',
  osdkMetadata: $osdkMetadata,
};
