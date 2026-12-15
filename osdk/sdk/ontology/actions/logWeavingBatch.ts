import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logWeavingBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    fabricType: {
      displayName: 'FabricType';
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
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    warpCount: {
      displayName: 'WarpCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    weftDensity: {
      displayName: 'WeftDensity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Records the completion of a fabric weaving batch, updating status and completion timestamp. High-stakes batches require human approval per governor soft-violation rule.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fabricType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly warpCount: ActionParam.PrimitiveType<'integer'>;

    readonly weftDensity: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the completion of a fabric weaving batch, updating status and completion timestamp. High-stakes batches require human approval per governor soft-violation rule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logWeavingBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logWeavingBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the completion of a fabric weaving batch, updating status and completion timestamp. High-stakes batches require human approval per governor soft-violation rule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fabricType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} warpCount
 * @param {ActionParam.PrimitiveType<"double">} weftDensity
 */
export interface logWeavingBatch extends ActionDefinition<logWeavingBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logWeavingBatch';
    description: 'Records the completion of a fabric weaving batch, updating status and completion timestamp. High-stakes batches require human approval per governor soft-violation rule.';
    displayName: 'Log Weaving Batch';
    modifiedEntities: {
      WeavingBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: logWeavingBatch.ParamsDefinition;
    rid: 'ri.action.log-weaving-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-weaving-batch';

    signatures: logWeavingBatch.Signatures;
  };
  apiName: 'logWeavingBatch';
  type: 'action';
  unsanitizedApiName: 'log-weaving-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const logWeavingBatch: logWeavingBatch = {
  apiName: 'logWeavingBatch',
  type: 'action',
  unsanitizedApiName: 'log-weaving-batch',
  osdkMetadata: $osdkMetadata,
};
