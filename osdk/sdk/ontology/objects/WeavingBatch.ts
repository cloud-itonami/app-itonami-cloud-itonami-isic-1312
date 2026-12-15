import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LoomEquipment } from './LoomEquipment.js';
import type { QualityInspection } from './QualityInspection.js';
import type { ComplianceProposal } from './ComplianceProposal.js';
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

export namespace WeavingBatch {
  export type PropertyKeys =
    | 'batchId'
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fabricType'
    | 'governanceStatus'
    | 'proposalId'
    | 'startedAt'
    | 'status'
    | 'updatedAt'
    | 'validationDigest'
    | 'warpCount'
    | 'weftDensity';

  export interface Links {
    readonly inspections: QualityInspection.ObjectSet;
    readonly producedBatches: LoomEquipment.ObjectSet;
    readonly referencedBatch: $SingleLinkAccessor<ComplianceProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'FabricType'
     */
    readonly fabricType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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
     *   display name: 'WarpCount'
     */
    readonly warpCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WeftDensity'
     */
    readonly weftDensity: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WeavingBatch, WeavingBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WeavingBatch.Props = keyof WeavingBatch.Props,
  > = $Osdk.Instance<WeavingBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WeavingBatch.Props = keyof WeavingBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WeavingBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WeavingBatch';
  primaryKeyApiName: 'batchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WeavingBatch.ObjectSet;
    props: WeavingBatch.Props;
    linksType: WeavingBatch.Links;
    strictProps: WeavingBatch.StrictProps;
    requiredProps: 'batchId';
    apiName: 'WeavingBatch';
    description: 'A production batch of woven fabric tracked through the plant from warp loading to completion logging.';
    displayName: 'Weaving Batch';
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
      inspections: $ObjectMetadata.Link<QualityInspection, true>;
      producedBatches: $ObjectMetadata.Link<LoomEquipment, true>;
      referencedBatch: $ObjectMetadata.Link<ComplianceProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FabricType'
       */
      fabricType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'WarpCount'
       */
      warpCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WeftDensity'
       */
      weftDensity: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.WeavingBatch';
    status: 'ACTIVE';
    titleProperty: 'batchId';
    type: 'object';
    visibility: undefined;
  };
}

export const WeavingBatch = {
  type: 'object',
  apiName: 'WeavingBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WeavingBatch',
  },
} satisfies WeavingBatch & { internalDoNotUseMetadata: { rid: string } } as WeavingBatch;
