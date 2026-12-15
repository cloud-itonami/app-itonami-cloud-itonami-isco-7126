import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyGovernorGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionId: {
      displayName: 'ActionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decision: {
      displayName: 'Decision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    policyRule: {
      displayName: 'PolicyRule';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHuman: {
      displayName: 'RequiresHuman';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Records a Plumbing Governor decision on a robot action, enforcing safety policies and routing human-required dispositions.
   */
  export interface Params {
    readonly actionId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly policyRule: ActionParam.PrimitiveType<'string'>;

    readonly requiresHuman?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a Plumbing Governor decision on a robot action, enforcing safety policies and routing human-required dispositions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyGovernorGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyGovernorGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a Plumbing Governor decision on a robot action, enforcing safety policies and routing human-required dispositions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} policyRule
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHuman]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyGovernorGate extends ActionDefinition<applyGovernorGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyGovernorGate';
    description: 'Records a Plumbing Governor decision on a robot action, enforcing safety policies and routing human-required dispositions.';
    displayName: 'Apply Governor Gate';
    modifiedEntities: {
      GovernorGate: {
        created: true;
        modified: false;
      };
    };
    parameters: applyGovernorGate.ParamsDefinition;
    rid: 'ri.action.apply-governor-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-governor-gate';

    signatures: applyGovernorGate.Signatures;
  };
  apiName: 'applyGovernorGate';
  type: 'action';
  unsanitizedApiName: 'apply-governor-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyGovernorGate: applyGovernorGate = {
  apiName: 'applyGovernorGate',
  type: 'action',
  unsanitizedApiName: 'apply-governor-gate',
  osdkMetadata: $osdkMetadata,
};
