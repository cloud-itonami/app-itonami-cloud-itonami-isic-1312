import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyPlantFacility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    facilityId: {
      displayName: 'FacilityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    facilityName: {
      displayName: 'FacilityName';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    locationRegion: {
      displayName: 'LocationRegion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loomCapacity: {
      displayName: 'LoomCapacity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Performs pre-verification of a plant facility for operations. Required before any batch or loom operations can proceed per governor hard-violation rule.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityId: ActionParam.PrimitiveType<'string'>;

    readonly facilityName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly locationRegion: ActionParam.PrimitiveType<'string'>;

    readonly loomCapacity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs pre-verification of a plant facility for operations. Required before any batch or loom operations can proceed per governor hard-violation rule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyPlantFacility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyPlantFacility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs pre-verification of a plant facility for operations. Required before any batch or loom operations can proceed per governor hard-violation rule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityId
 * @param {ActionParam.PrimitiveType<"string">} facilityName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} locationRegion
 * @param {ActionParam.PrimitiveType<"integer">} loomCapacity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyPlantFacility extends ActionDefinition<verifyPlantFacility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyPlantFacility';
    description: 'Performs pre-verification of a plant facility for operations. Required before any batch or loom operations can proceed per governor hard-violation rule.';
    displayName: 'Verify Plant Facility';
    modifiedEntities: {
      PlantFacility: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyPlantFacility.ParamsDefinition;
    rid: 'ri.action.verify-plant-facility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-plant-facility';

    signatures: verifyPlantFacility.Signatures;
  };
  apiName: 'verifyPlantFacility';
  type: 'action';
  unsanitizedApiName: 'verify-plant-facility';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyPlantFacility: verifyPlantFacility = {
  apiName: 'verifyPlantFacility',
  type: 'action',
  unsanitizedApiName: 'verify-plant-facility',
  osdkMetadata: $osdkMetadata,
};
