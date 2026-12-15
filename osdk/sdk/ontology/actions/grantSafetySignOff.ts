import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantSafetySignOff {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    approverName: {
      displayName: 'ApproverName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conditions: {
      displayName: 'Conditions';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Records a human approval for a high-risk or safety-critical robot operation, attaching conditions and risk classification.
   */
  export interface Params {
    readonly approvedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly approverName: ActionParam.PrimitiveType<'string'>;

    readonly conditions?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a human approval for a high-risk or safety-critical robot operation, attaching conditions and risk classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantSafetySignOff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantSafetySignOff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a human approval for a high-risk or safety-critical robot operation, attaching conditions and risk classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} approvedAt
 * @param {ActionParam.PrimitiveType<"string">} approverName
 * @param {ActionParam.PrimitiveType<"string">} [conditions]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"string">} riskLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface grantSafetySignOff extends ActionDefinition<grantSafetySignOff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantSafetySignOff';
    description: 'Records a human approval for a high-risk or safety-critical robot operation, attaching conditions and risk classification.';
    displayName: 'Grant Safety Sign-Off';
    modifiedEntities: {
      SafetySignOff: {
        created: true;
        modified: false;
      };
    };
    parameters: grantSafetySignOff.ParamsDefinition;
    rid: 'ri.action.grant-safety-sign-off';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-safety-sign-off';

    signatures: grantSafetySignOff.Signatures;
  };
  apiName: 'grantSafetySignOff';
  type: 'action';
  unsanitizedApiName: 'grant-safety-sign-off';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantSafetySignOff: grantSafetySignOff = {
  apiName: 'grantSafetySignOff',
  type: 'action',
  unsanitizedApiName: 'grant-safety-sign-off',
  osdkMetadata: $osdkMetadata,
};
