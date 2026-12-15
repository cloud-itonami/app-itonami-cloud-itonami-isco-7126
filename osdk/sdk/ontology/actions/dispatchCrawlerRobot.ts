import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchCrawlerRobot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batteryLevel: {
      displayName: 'BatteryLevel';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchTime: {
      displayName: 'DispatchTime';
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
    isGated: {
      displayName: 'IsGated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    missionType: {
      displayName: 'MissionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    telemetryStreamId: {
      displayName: 'TelemetryStreamId';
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
  };

  /**
   * Assigns a pipe-inspection crawler robot to a work order, creating a mission record with telemetry stream and checking governor gate requirements.
   */
  export interface Params {
    readonly batteryLevel?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly missionType: ActionParam.PrimitiveType<'string'>;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly telemetryStreamId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a pipe-inspection crawler robot to a work order, creating a mission record with telemetry stream and checking governor gate requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchCrawlerRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchCrawlerRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a pipe-inspection crawler robot to a work order, creating a mission record with telemetry stream and checking governor gate requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [batteryLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchTime
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGated]
 * @param {ActionParam.PrimitiveType<"string">} missionType
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"string">} [telemetryStreamId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchCrawlerRobot extends ActionDefinition<dispatchCrawlerRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchCrawlerRobot';
    description: 'Assigns a pipe-inspection crawler robot to a work order, creating a mission record with telemetry stream and checking governor gate requirements.';
    displayName: 'Dispatch Crawler Robot';
    modifiedEntities: {
      RobotDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchCrawlerRobot.ParamsDefinition;
    rid: 'ri.action.dispatch-crawler-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-crawler-robot';

    signatures: dispatchCrawlerRobot.Signatures;
  };
  apiName: 'dispatchCrawlerRobot';
  type: 'action';
  unsanitizedApiName: 'dispatch-crawler-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchCrawlerRobot: dispatchCrawlerRobot = {
  apiName: 'dispatchCrawlerRobot',
  type: 'action',
  unsanitizedApiName: 'dispatch-crawler-robot',
  osdkMetadata: $osdkMetadata,
};
