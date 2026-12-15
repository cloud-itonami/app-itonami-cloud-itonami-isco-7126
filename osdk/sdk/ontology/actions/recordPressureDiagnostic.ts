import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPressureDiagnostic {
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
    holdTimeSeconds: {
      displayName: 'HoldTimeSeconds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pipeSegmentId: {
      displayName: 'PipeSegmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pressureDrop: {
      displayName: 'PressureDrop';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    result: {
      displayName: 'Result';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    testPressure: {
      displayName: 'TestPressure';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Logs a pressure-test or leak-detection result from a robot mission, capturing measurements and determining pass/fail outcome.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdTimeSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pipeSegmentId: ActionParam.PrimitiveType<'string'>;

    readonly pressureDrop?: ActionParam.PrimitiveType<'double'> | null;

    readonly result?: ActionParam.PrimitiveType<'string'> | null;

    readonly testPressure: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a pressure-test or leak-detection result from a robot mission, capturing measurements and determining pass/fail outcome.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPressureDiagnostic.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPressureDiagnostic.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a pressure-test or leak-detection result from a robot mission, capturing measurements and determining pass/fail outcome.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} holdTimeSeconds
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"string">} pipeSegmentId
 * @param {ActionParam.PrimitiveType<"double">} [pressureDrop]
 * @param {ActionParam.PrimitiveType<"string">} [result]
 * @param {ActionParam.PrimitiveType<"double">} testPressure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPressureDiagnostic extends ActionDefinition<recordPressureDiagnostic.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPressureDiagnostic';
    description: 'Logs a pressure-test or leak-detection result from a robot mission, capturing measurements and determining pass/fail outcome.';
    displayName: 'Record Pressure Diagnostic';
    modifiedEntities: {
      PressureDiagnostic: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPressureDiagnostic.ParamsDefinition;
    rid: 'ri.action.record-pressure-diagnostic';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-pressure-diagnostic';

    signatures: recordPressureDiagnostic.Signatures;
  };
  apiName: 'recordPressureDiagnostic';
  type: 'action';
  unsanitizedApiName: 'record-pressure-diagnostic';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPressureDiagnostic: recordPressureDiagnostic = {
  apiName: 'recordPressureDiagnostic',
  type: 'action',
  unsanitizedApiName: 'record-pressure-diagnostic',
  osdkMetadata: $osdkMetadata,
};
