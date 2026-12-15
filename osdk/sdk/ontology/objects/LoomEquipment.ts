import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WeavingBatch } from './WeavingBatch.js';
import type { PlantFacility } from './PlantFacility.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace LoomEquipment {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'facilityId'
    | 'governanceStatus'
    | 'isOperational'
    | 'lastCalibratedAt'
    | 'loomId'
    | 'loomModel'
    | 'maintenanceDueAt'
    | 'shuttleSpeedRpm'
    | 'updatedAt'
    | 'validationDigest'
    | 'warpTensionSetting';

  export interface Links {
    readonly hostingFacility: $SingleLinkAccessor<PlantFacility>;
    readonly loomUsed: $SingleLinkAccessor<WeavingBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FacilityId'
     */
    readonly facilityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCalibratedAt'
     */
    readonly lastCalibratedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoomId'
     */
    readonly loomId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LoomModel'
     */
    readonly loomModel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceDueAt'
     */
    readonly maintenanceDueAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShuttleSpeedRpm'
     */
    readonly shuttleSpeedRpm: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WarpTensionSetting'
     */
    readonly warpTensionSetting: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LoomEquipment, LoomEquipment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LoomEquipment.Props = keyof LoomEquipment.Props,
  > = $Osdk.Instance<LoomEquipment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LoomEquipment.Props = keyof LoomEquipment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LoomEquipment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LoomEquipment';
  primaryKeyApiName: 'loomId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LoomEquipment.ObjectSet;
    props: LoomEquipment.Props;
    linksType: LoomEquipment.Links;
    strictProps: LoomEquipment.StrictProps;
    requiredProps: 'loomId';
    apiName: 'LoomEquipment';
    description: 'A physical loom unit on the weaving plant floor, tracked for maintenance, calibration, and operational status.';
    displayName: 'Loom Equipment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      hostingFacility: $ObjectMetadata.Link<PlantFacility, false>;
      loomUsed: $ObjectMetadata.Link<WeavingBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'loomId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityId'
       */
      facilityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCalibratedAt'
       */
      lastCalibratedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoomId'
       */
      loomId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoomModel'
       */
      loomModel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceDueAt'
       */
      maintenanceDueAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShuttleSpeedRpm'
       */
      shuttleSpeedRpm: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WarpTensionSetting'
       */
      warpTensionSetting: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.LoomEquipment';
    status: 'ACTIVE';
    titleProperty: 'loomId';
    type: 'object';
    visibility: undefined;
  };
}

export const LoomEquipment = {
  type: 'object',
  apiName: 'LoomEquipment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'loomId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LoomEquipment',
  },
} satisfies LoomEquipment & { internalDoNotUseMetadata: { rid: string } } as LoomEquipment;
