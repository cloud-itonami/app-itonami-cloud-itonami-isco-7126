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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7126 under ADR-2608130100 and ADR-0093.",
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

export const objWorkOrder = defineObject({
  apiName: "WorkOrder",
  displayName: "Work Order",
  pluralDisplayName: "Work Orders",
  description: "A customer job request for plumbing inspection, repair, or pressure testing, tracked from intake through completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    customerName: str(),
    address: str(),
    serviceType: str(),
    status: str(),
    scheduledDate: ts(),
    estimatedHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotDispatch = defineObject({
  apiName: "RobotDispatch",
  displayName: "Robot Dispatch",
  pluralDisplayName: "Robot Dispatchs",
  description: "A dispatch record assigning a pipe-inspection crawler robot to a specific work order, including mission parameters and telemetry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotId: str(),
    missionType: str(),
    dispatchTime: ts(),
    telemetryStreamId: str(),
    batteryLevel: dbl(),
    isGated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPressureDiagnostic = defineObject({
  apiName: "PressureDiagnostic",
  displayName: "Pressure Diagnostic",
  pluralDisplayName: "Pressure Diagnostics",
  description: "A recorded pressure-test or leak-detection result from a robot mission, including measurements and pass/fail determination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipeSegmentId: str(),
    testPressure: dbl(),
    holdTimeSeconds: int(),
    pressureDrop: dbl(),
    result: str(),
    measuredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetySignOff = defineObject({
  apiName: "SafetySignOff",
  displayName: "Safety Sign-Off",
  pluralDisplayName: "Safety Sign-Offs",
  description: "A human approval record for high-risk or safety-critical robot operations such as working near live water/gas lines or in occupied residences.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approverName: str(),
    riskLevel: str(),
    approvedAt: ts(),
    conditions: str(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceRecord = defineObject({
  apiName: "ServiceRecord",
  displayName: "Service Record",
  pluralDisplayName: "Service Records",
  description: "A permanent record of completed plumbing work including findings, repairs performed, and customer acknowledgment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    summary: str(),
    findings: str(),
    repairsPerformed: int(),
    totalCost: dbl(),
    completedAt: ts(),
    customerAcknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "A Plumbing Governor decision record that gates robot actions, enforcing safety policies and human-required dispositions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionId: str(),
    decision: str(),
    policyRule: str(),
    decidedAt: ts(),
    requiresHuman: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkOrderHasRobotDispatch = defineLink({
  apiName: "workOrderHasRobotDispatch",
  one: {
    object: objWorkOrder,
    metadata: {
      apiName: "robotDispatches",
      displayName: "robotDispatches",
      pluralDisplayName: "robotDispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotDispatch,
    metadata: {
      apiName: "workOrder",
      displayName: "workOrder",
      pluralDisplayName: "workOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotDispatchProducedDiagnostic = defineLink({
  apiName: "robotDispatchProducedDiagnostic",
  one: {
    object: objRobotDispatch,
    metadata: {
      apiName: "diagnostics",
      displayName: "diagnostics",
      pluralDisplayName: "diagnostics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPressureDiagnostic,
    metadata: {
      apiName: "robotDispatch",
      displayName: "robotDispatch",
      pluralDisplayName: "robotDispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotDispatchRequiresSafetySignOff = defineLink({
  apiName: "robotDispatchRequiresSafetySignOff",
  one: {
    object: objRobotDispatch,
    metadata: {
      apiName: "safetySignOffs",
      displayName: "safetySignOffs",
      pluralDisplayName: "safetySignOffs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetySignOff,
    metadata: {
      apiName: "robotDispatch",
      displayName: "robotDispatch",
      pluralDisplayName: "robotDispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkOrderCompletedWithServiceRecord = defineLink({
  apiName: "workOrderCompletedWithServiceRecord",
  one: {
    object: objWorkOrder,
    metadata: {
      apiName: "serviceRecords",
      displayName: "serviceRecords",
      pluralDisplayName: "serviceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceRecord,
    metadata: {
      apiName: "workOrder",
      displayName: "workOrder",
      pluralDisplayName: "workOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorGateAppliedToRobotDispatch = defineLink({
  apiName: "governorGateAppliedToRobotDispatch",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "governorGates",
      displayName: "governorGates",
      pluralDisplayName: "governorGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotDispatch,
    metadata: {
      apiName: "robotDispatch",
      displayName: "robotDispatch",
      pluralDisplayName: "robotDispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateWorkOrder = defineCreateObjectAction({
  objectType: objWorkOrder,
  apiName: "create-work-order",
  displayName: "Create Work Order",
  description: "Creates a new plumbing work order from a customer request, setting initial status to pending and scheduling the service visit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    customerName: reqStr(),
    address: reqStr(),
    serviceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchCrawlerRobot = defineCreateObjectAction({
  objectType: objRobotDispatch,
  apiName: "dispatch-crawler-robot",
  displayName: "Dispatch Crawler Robot",
  description: "Assigns a pipe-inspection crawler robot to a work order, creating a mission record with telemetry stream and checking governor gate requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotId: reqStr(),
    missionType: reqStr(),
    dispatchTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPressureDiagnostic = defineCreateObjectAction({
  objectType: objPressureDiagnostic,
  apiName: "record-pressure-diagnostic",
  displayName: "Record Pressure Diagnostic",
  description: "Logs a pressure-test or leak-detection result from a robot mission, capturing measurements and determining pass/fail outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipeSegmentId: reqStr(),
    testPressure: reqDbl(),
    holdTimeSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantSafetySignOff = defineCreateObjectAction({
  objectType: objSafetySignOff,
  apiName: "grant-safety-sign-off",
  displayName: "Grant Safety Sign-Off",
  description: "Records a human approval for a high-risk or safety-critical robot operation, attaching conditions and risk classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approverName: reqStr(),
    riskLevel: reqStr(),
    approvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteServiceRecord = defineCreateObjectAction({
  objectType: objServiceRecord,
  apiName: "complete-service-record",
  displayName: "Complete Service Record",
  description: "Finalizes a service record with findings, repairs performed, and total cost, marking the work order as completed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    summary: reqStr(),
    findings: reqStr(),
    repairsPerformed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "apply-governor-gate",
  displayName: "Apply Governor Gate",
  description: "Records a Plumbing Governor decision on a robot action, enforcing safety policies and routing human-required dispositions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionId: reqStr(),
    decision: reqStr(),
    policyRule: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
