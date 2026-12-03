import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  MicrosoftGraphGroupCollectionResponseSchema,
  MicrosoftGraphPrintCertificateSigningRequestSchema,
  MicrosoftGraphPrintConnectorCollectionResponseSchema,
  MicrosoftGraphPrintConnectorSchema,
  MicrosoftGraphPrintOperationCollectionResponseSchema,
  MicrosoftGraphPrintOperationSchema,
  MicrosoftGraphPrintSchema,
  MicrosoftGraphPrintServiceCollectionResponseSchema,
  MicrosoftGraphPrintServiceEndpointCollectionResponseSchema,
  MicrosoftGraphPrintServiceEndpointSchema,
  MicrosoftGraphPrintServiceSchema,
  MicrosoftGraphPrintTaskCollectionResponseSchema,
  MicrosoftGraphPrintTaskDefinitionCollectionResponseSchema,
  MicrosoftGraphPrintTaskDefinitionSchema,
  MicrosoftGraphPrintTaskSchema,
  MicrosoftGraphPrintTaskTriggerCollectionResponseSchema,
  MicrosoftGraphPrintTaskTriggerSchema,
  MicrosoftGraphPrinterCollectionResponseSchema,
  MicrosoftGraphPrinterSchema,
  MicrosoftGraphPrinterShareCollectionResponseSchema,
  MicrosoftGraphPrinterShareSchema,
  MicrosoftGraphUserCollectionResponseSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const printRouter = t.router({
  getPrint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'settings',
                'connectors',
                'operations',
                'printers',
                'services',
                'shares',
                'taskDefinitions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'connectors',
                'operations',
                'printers',
                'services',
                'shares',
                'taskDefinitions',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrint: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPrintSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'appVersion',
                'appVersion desc',
                'displayName',
                'displayName desc',
                'fullyQualifiedDomainName',
                'fullyQualifiedDomainName desc',
                'location',
                'location desc',
                'operatingSystem',
                'operatingSystem desc',
                'registeredDateTime',
                'registeredDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appVersion',
                'displayName',
                'fullyQualifiedDomainName',
                'location',
                'operatingSystem',
                'registeredDateTime',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintConnectorCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintConnectors: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPrintConnectorSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintConnectorsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintConnectorsPrintConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printConnector-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appVersion',
                'displayName',
                'fullyQualifiedDomainName',
                'location',
                'operatingSystem',
                'registeredDateTime',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintConnectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintConnectorsPrintConnectorId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'printConnector-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintConnectorsPrintConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printConnector-id': Schema.String,
          body: MicrosoftGraphPrintConnectorSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'createdDateTime',
                'createdDateTime desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'createdDateTime', 'status'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintOperationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintOperations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPrintOperationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintOperationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintOperationsPrintOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printOperation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'createdDateTime', 'status'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintOperationsPrintOperationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'printOperation-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintOperationsPrintOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printOperation-id': Schema.String,
          body: MicrosoftGraphPrintOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrinters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'capabilities',
                'capabilities desc',
                'defaults',
                'defaults desc',
                'displayName',
                'displayName desc',
                'isAcceptingJobs',
                'isAcceptingJobs desc',
                'location',
                'location desc',
                'manufacturer',
                'manufacturer desc',
                'model',
                'model desc',
                'status',
                'status desc',
                'hasPhysicalDevice',
                'hasPhysicalDevice desc',
                'isShared',
                'isShared desc',
                'lastSeenDateTime',
                'lastSeenDateTime desc',
                'registeredDateTime',
                'registeredDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'capabilities',
                'defaults',
                'displayName',
                'isAcceptingJobs',
                'location',
                'manufacturer',
                'model',
                'status',
                'hasPhysicalDevice',
                'isShared',
                'lastSeenDateTime',
                'registeredDateTime',
                'jobs',
                'connectors',
                'shares',
                'taskTriggers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'jobs', 'connectors', 'shares', 'taskTriggers']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrinterCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintPrinters: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPrinterSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrinterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintPrintersMicrosoftGraphCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateSigningRequest: Schema.optionalKey(
            MicrosoftGraphPrintCertificateSigningRequestSchema,
          ),
          connectorId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          displayName: Schema.optionalKey(Schema.String),
          hasPhysicalDevice: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          manufacturer: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          physicalDeviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printer-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'capabilities',
                'defaults',
                'displayName',
                'isAcceptingJobs',
                'location',
                'manufacturer',
                'model',
                'status',
                'hasPhysicalDevice',
                'isShared',
                'lastSeenDateTime',
                'registeredDateTime',
                'jobs',
                'connectors',
                'shares',
                'taskTriggers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'jobs', 'connectors', 'shares', 'taskTriggers']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrinterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintPrintersPrinterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'printer-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintPrintersPrinterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'printer-id': Schema.String, body: MicrosoftGraphPrinterSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrinterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printer-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'appVersion',
                'appVersion desc',
                'displayName',
                'displayName desc',
                'fullyQualifiedDomainName',
                'fullyQualifiedDomainName desc',
                'location',
                'location desc',
                'operatingSystem',
                'operatingSystem desc',
                'registeredDateTime',
                'registeredDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appVersion',
                'displayName',
                'fullyQualifiedDomainName',
                'location',
                'operatingSystem',
                'registeredDateTime',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintConnectorCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdConnectorsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printer-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdConnectorsPrintConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printer-id': Schema.String,
          'printConnector-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appVersion',
                'displayName',
                'fullyQualifiedDomainName',
                'location',
                'operatingSystem',
                'registeredDateTime',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintConnectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintPrintersPrinterIdMicrosoftGraphRestoreFactoryDefaults: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'printer-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdShares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printer-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'capabilities',
                'capabilities desc',
                'defaults',
                'defaults desc',
                'displayName',
                'displayName desc',
                'isAcceptingJobs',
                'isAcceptingJobs desc',
                'location',
                'location desc',
                'manufacturer',
                'manufacturer desc',
                'model',
                'model desc',
                'status',
                'status desc',
                'allowAllUsers',
                'allowAllUsers desc',
                'createdDateTime',
                'createdDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'capabilities',
                'defaults',
                'displayName',
                'isAcceptingJobs',
                'location',
                'manufacturer',
                'model',
                'status',
                'allowAllUsers',
                'createdDateTime',
                'jobs',
                'allowedGroups',
                'allowedUsers',
                'printer',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'jobs', 'allowedGroups', 'allowedUsers', 'printer']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrinterShareCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdSharesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printer-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdSharesPrinterShareId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printer-id': Schema.String,
          'printerShare-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'capabilities',
                'defaults',
                'displayName',
                'isAcceptingJobs',
                'location',
                'manufacturer',
                'model',
                'status',
                'allowAllUsers',
                'createdDateTime',
                'jobs',
                'allowedGroups',
                'allowedUsers',
                'printer',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'jobs', 'allowedGroups', 'allowedUsers', 'printer']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrinterShareSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdTaskTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printer-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'id desc', 'event', 'event desc'])).check(
              Schema.isUnique(),
            ),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'event', 'definition'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'definition'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskTriggerCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintPrintersPrinterIdTaskTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'printer-id': Schema.String, body: MicrosoftGraphPrintTaskTriggerSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskTriggerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdTaskTriggersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printer-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printer-id': Schema.String,
          'printTaskTrigger-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'event', 'definition'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'definition'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'printer-id': Schema.String, 'printTaskTrigger-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printer-id': Schema.String,
          'printTaskTrigger-id': Schema.String,
          body: MicrosoftGraphPrintTaskTriggerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskTriggerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerIdDefinition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printer-id': Schema.String,
          'printTaskTrigger-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'createdBy', 'displayName', 'tasks'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'tasks'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'id desc'])).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'endpoints'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'endpoints'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintServiceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintServices: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPrintServiceSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesPrintServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printService-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'endpoints'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'endpoints'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintServicesPrintServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'printService-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintServicesPrintServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'printService-id': Schema.String, body: MicrosoftGraphPrintServiceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesPrintServiceIdEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printService-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'uri',
                'uri desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName', 'uri'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintServiceEndpointCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintServicesPrintServiceIdEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printService-id': Schema.String,
          body: MicrosoftGraphPrintServiceEndpointSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintServiceEndpointSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesPrintServiceIdEndpointsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printService-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesPrintServiceIdEndpointsPrintServiceEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printService-id': Schema.String,
          'printServiceEndpoint-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName', 'uri'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintServiceEndpointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintServicesPrintServiceIdEndpointsPrintServiceEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printService-id': Schema.String,
          'printServiceEndpoint-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintServicesPrintServiceIdEndpointsPrintServiceEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printService-id': Schema.String,
          'printServiceEndpoint-id': Schema.String,
          body: MicrosoftGraphPrintServiceEndpointSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintServiceEndpointSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintShares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'capabilities',
                'capabilities desc',
                'defaults',
                'defaults desc',
                'displayName',
                'displayName desc',
                'isAcceptingJobs',
                'isAcceptingJobs desc',
                'location',
                'location desc',
                'manufacturer',
                'manufacturer desc',
                'model',
                'model desc',
                'status',
                'status desc',
                'allowAllUsers',
                'allowAllUsers desc',
                'createdDateTime',
                'createdDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'capabilities',
                'defaults',
                'displayName',
                'isAcceptingJobs',
                'location',
                'manufacturer',
                'model',
                'status',
                'allowAllUsers',
                'createdDateTime',
                'jobs',
                'allowedGroups',
                'allowedUsers',
                'printer',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'jobs', 'allowedGroups', 'allowedUsers', 'printer']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrinterShareCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintShares: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPrinterShareSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrinterShareSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printerShare-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'capabilities',
                'defaults',
                'displayName',
                'isAcceptingJobs',
                'location',
                'manufacturer',
                'model',
                'status',
                'allowAllUsers',
                'createdDateTime',
                'jobs',
                'allowedGroups',
                'allowedUsers',
                'printer',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'jobs', 'allowedGroups', 'allowedUsers', 'printer']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrinterShareSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintSharesPrinterShareId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'printerShare-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintSharesPrinterShareId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'printerShare-id': Schema.String, body: MicrosoftGraphPrinterShareSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrinterShareSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printerShare-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'deletedDateTime',
                'deletedDateTime desc',
                'assignedLabels',
                'assignedLabels desc',
                'assignedLicenses',
                'assignedLicenses desc',
                'classification',
                'classification desc',
                'createdDateTime',
                'createdDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'expirationDateTime',
                'expirationDateTime desc',
                'groupTypes',
                'groupTypes desc',
                'hasMembersWithLicenseErrors',
                'hasMembersWithLicenseErrors desc',
                'isAssignableToRole',
                'isAssignableToRole desc',
                'licenseProcessingState',
                'licenseProcessingState desc',
                'mail',
                'mail desc',
                'mailEnabled',
                'mailEnabled desc',
                'mailNickname',
                'mailNickname desc',
                'membershipRule',
                'membershipRule desc',
                'membershipRuleProcessingState',
                'membershipRuleProcessingState desc',
                'onPremisesDomainName',
                'onPremisesDomainName desc',
                'onPremisesLastSyncDateTime',
                'onPremisesLastSyncDateTime desc',
                'onPremisesNetBiosName',
                'onPremisesNetBiosName desc',
                'onPremisesProvisioningErrors',
                'onPremisesProvisioningErrors desc',
                'onPremisesSamAccountName',
                'onPremisesSamAccountName desc',
                'onPremisesSecurityIdentifier',
                'onPremisesSecurityIdentifier desc',
                'onPremisesSyncEnabled',
                'onPremisesSyncEnabled desc',
                'preferredDataLocation',
                'preferredDataLocation desc',
                'preferredLanguage',
                'preferredLanguage desc',
                'proxyAddresses',
                'proxyAddresses desc',
                'renewedDateTime',
                'renewedDateTime desc',
                'securityEnabled',
                'securityEnabled desc',
                'securityIdentifier',
                'securityIdentifier desc',
                'theme',
                'theme desc',
                'visibility',
                'visibility desc',
                'allowExternalSenders',
                'allowExternalSenders desc',
                'autoSubscribeNewMembers',
                'autoSubscribeNewMembers desc',
                'hideFromAddressLists',
                'hideFromAddressLists desc',
                'hideFromOutlookClients',
                'hideFromOutlookClients desc',
                'isSubscribedByMail',
                'isSubscribedByMail desc',
                'unseenCount',
                'unseenCount desc',
                'isArchived',
                'isArchived desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'assignedLabels',
                'assignedLicenses',
                'classification',
                'createdDateTime',
                'description',
                'displayName',
                'expirationDateTime',
                'groupTypes',
                'hasMembersWithLicenseErrors',
                'isAssignableToRole',
                'licenseProcessingState',
                'mail',
                'mailEnabled',
                'mailNickname',
                'membershipRule',
                'membershipRuleProcessingState',
                'onPremisesDomainName',
                'onPremisesLastSyncDateTime',
                'onPremisesNetBiosName',
                'onPremisesProvisioningErrors',
                'onPremisesSamAccountName',
                'onPremisesSecurityIdentifier',
                'onPremisesSyncEnabled',
                'preferredDataLocation',
                'preferredLanguage',
                'proxyAddresses',
                'renewedDateTime',
                'securityEnabled',
                'securityIdentifier',
                'theme',
                'visibility',
                'allowExternalSenders',
                'autoSubscribeNewMembers',
                'hideFromAddressLists',
                'hideFromOutlookClients',
                'isSubscribedByMail',
                'unseenCount',
                'isArchived',
                'appRoleAssignments',
                'createdOnBehalfOf',
                'memberOf',
                'members',
                'membersWithLicenseErrors',
                'owners',
                'permissionGrants',
                'settings',
                'transitiveMemberOf',
                'transitiveMembers',
                'acceptedSenders',
                'calendar',
                'calendarView',
                'conversations',
                'events',
                'rejectedSenders',
                'threads',
                'drive',
                'drives',
                'sites',
                'extensions',
                'groupLifecyclePolicies',
                'planner',
                'onenote',
                'photo',
                'photos',
                'team',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appRoleAssignments',
                'createdOnBehalfOf',
                'memberOf',
                'members',
                'membersWithLicenseErrors',
                'owners',
                'permissionGrants',
                'settings',
                'transitiveMemberOf',
                'transitiveMembers',
                'acceptedSenders',
                'calendar',
                'calendarView',
                'conversations',
                'events',
                'rejectedSenders',
                'threads',
                'drive',
                'drives',
                'sites',
                'extensions',
                'groupLifecyclePolicies',
                'planner',
                'onenote',
                'photo',
                'photos',
                'team',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedGroupsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printerShare-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedGroupsRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printerShare-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'deletedDateTime',
                'deletedDateTime desc',
                'assignedLabels',
                'assignedLabels desc',
                'assignedLicenses',
                'assignedLicenses desc',
                'classification',
                'classification desc',
                'createdDateTime',
                'createdDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'expirationDateTime',
                'expirationDateTime desc',
                'groupTypes',
                'groupTypes desc',
                'hasMembersWithLicenseErrors',
                'hasMembersWithLicenseErrors desc',
                'isAssignableToRole',
                'isAssignableToRole desc',
                'licenseProcessingState',
                'licenseProcessingState desc',
                'mail',
                'mail desc',
                'mailEnabled',
                'mailEnabled desc',
                'mailNickname',
                'mailNickname desc',
                'membershipRule',
                'membershipRule desc',
                'membershipRuleProcessingState',
                'membershipRuleProcessingState desc',
                'onPremisesDomainName',
                'onPremisesDomainName desc',
                'onPremisesLastSyncDateTime',
                'onPremisesLastSyncDateTime desc',
                'onPremisesNetBiosName',
                'onPremisesNetBiosName desc',
                'onPremisesProvisioningErrors',
                'onPremisesProvisioningErrors desc',
                'onPremisesSamAccountName',
                'onPremisesSamAccountName desc',
                'onPremisesSecurityIdentifier',
                'onPremisesSecurityIdentifier desc',
                'onPremisesSyncEnabled',
                'onPremisesSyncEnabled desc',
                'preferredDataLocation',
                'preferredDataLocation desc',
                'preferredLanguage',
                'preferredLanguage desc',
                'proxyAddresses',
                'proxyAddresses desc',
                'renewedDateTime',
                'renewedDateTime desc',
                'securityEnabled',
                'securityEnabled desc',
                'securityIdentifier',
                'securityIdentifier desc',
                'theme',
                'theme desc',
                'visibility',
                'visibility desc',
                'allowExternalSenders',
                'allowExternalSenders desc',
                'autoSubscribeNewMembers',
                'autoSubscribeNewMembers desc',
                'hideFromAddressLists',
                'hideFromAddressLists desc',
                'hideFromOutlookClients',
                'hideFromOutlookClients desc',
                'isSubscribedByMail',
                'isSubscribedByMail desc',
                'unseenCount',
                'unseenCount desc',
                'isArchived',
                'isArchived desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintSharesPrinterShareIdAllowedGroupsRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printerShare-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintSharesPrinterShareIdAllowedGroupsGroupIdRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printerShare-id': Schema.String,
          'group-id': Schema.String,
          '@id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printerShare-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'deletedDateTime',
                'deletedDateTime desc',
                'accountEnabled',
                'accountEnabled desc',
                'ageGroup',
                'ageGroup desc',
                'assignedLicenses',
                'assignedLicenses desc',
                'assignedPlans',
                'assignedPlans desc',
                'authorizationInfo',
                'authorizationInfo desc',
                'businessPhones',
                'businessPhones desc',
                'city',
                'city desc',
                'companyName',
                'companyName desc',
                'consentProvidedForMinor',
                'consentProvidedForMinor desc',
                'country',
                'country desc',
                'createdDateTime',
                'createdDateTime desc',
                'creationType',
                'creationType desc',
                'department',
                'department desc',
                'displayName',
                'displayName desc',
                'employeeHireDate',
                'employeeHireDate desc',
                'employeeId',
                'employeeId desc',
                'employeeLeaveDateTime',
                'employeeLeaveDateTime desc',
                'employeeOrgData',
                'employeeOrgData desc',
                'employeeType',
                'employeeType desc',
                'externalUserState',
                'externalUserState desc',
                'externalUserStateChangeDateTime',
                'externalUserStateChangeDateTime desc',
                'faxNumber',
                'faxNumber desc',
                'givenName',
                'givenName desc',
                'identities',
                'identities desc',
                'imAddresses',
                'imAddresses desc',
                'isResourceAccount',
                'isResourceAccount desc',
                'jobTitle',
                'jobTitle desc',
                'lastPasswordChangeDateTime',
                'lastPasswordChangeDateTime desc',
                'legalAgeGroupClassification',
                'legalAgeGroupClassification desc',
                'licenseAssignmentStates',
                'licenseAssignmentStates desc',
                'mail',
                'mail desc',
                'mailNickname',
                'mailNickname desc',
                'mobilePhone',
                'mobilePhone desc',
                'officeLocation',
                'officeLocation desc',
                'onPremisesDistinguishedName',
                'onPremisesDistinguishedName desc',
                'onPremisesDomainName',
                'onPremisesDomainName desc',
                'onPremisesExtensionAttributes',
                'onPremisesExtensionAttributes desc',
                'onPremisesImmutableId',
                'onPremisesImmutableId desc',
                'onPremisesLastSyncDateTime',
                'onPremisesLastSyncDateTime desc',
                'onPremisesProvisioningErrors',
                'onPremisesProvisioningErrors desc',
                'onPremisesSamAccountName',
                'onPremisesSamAccountName desc',
                'onPremisesSecurityIdentifier',
                'onPremisesSecurityIdentifier desc',
                'onPremisesSyncEnabled',
                'onPremisesSyncEnabled desc',
                'onPremisesUserPrincipalName',
                'onPremisesUserPrincipalName desc',
                'otherMails',
                'otherMails desc',
                'passwordPolicies',
                'passwordPolicies desc',
                'passwordProfile',
                'passwordProfile desc',
                'postalCode',
                'postalCode desc',
                'preferredDataLocation',
                'preferredDataLocation desc',
                'preferredLanguage',
                'preferredLanguage desc',
                'provisionedPlans',
                'provisionedPlans desc',
                'proxyAddresses',
                'proxyAddresses desc',
                'securityIdentifier',
                'securityIdentifier desc',
                'showInAddressList',
                'showInAddressList desc',
                'signInSessionsValidFromDateTime',
                'signInSessionsValidFromDateTime desc',
                'state',
                'state desc',
                'streetAddress',
                'streetAddress desc',
                'surname',
                'surname desc',
                'usageLocation',
                'usageLocation desc',
                'userPrincipalName',
                'userPrincipalName desc',
                'userType',
                'userType desc',
                'mailboxSettings',
                'mailboxSettings desc',
                'deviceEnrollmentLimit',
                'deviceEnrollmentLimit desc',
                'aboutMe',
                'aboutMe desc',
                'birthday',
                'birthday desc',
                'hireDate',
                'hireDate desc',
                'interests',
                'interests desc',
                'mySite',
                'mySite desc',
                'pastProjects',
                'pastProjects desc',
                'preferredName',
                'preferredName desc',
                'responsibilities',
                'responsibilities desc',
                'schools',
                'schools desc',
                'skills',
                'skills desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'accountEnabled',
                'ageGroup',
                'assignedLicenses',
                'assignedPlans',
                'authorizationInfo',
                'businessPhones',
                'city',
                'companyName',
                'consentProvidedForMinor',
                'country',
                'createdDateTime',
                'creationType',
                'department',
                'displayName',
                'employeeHireDate',
                'employeeId',
                'employeeLeaveDateTime',
                'employeeOrgData',
                'employeeType',
                'externalUserState',
                'externalUserStateChangeDateTime',
                'faxNumber',
                'givenName',
                'identities',
                'imAddresses',
                'isResourceAccount',
                'jobTitle',
                'lastPasswordChangeDateTime',
                'legalAgeGroupClassification',
                'licenseAssignmentStates',
                'mail',
                'mailNickname',
                'mobilePhone',
                'officeLocation',
                'onPremisesDistinguishedName',
                'onPremisesDomainName',
                'onPremisesExtensionAttributes',
                'onPremisesImmutableId',
                'onPremisesLastSyncDateTime',
                'onPremisesProvisioningErrors',
                'onPremisesSamAccountName',
                'onPremisesSecurityIdentifier',
                'onPremisesSyncEnabled',
                'onPremisesUserPrincipalName',
                'otherMails',
                'passwordPolicies',
                'passwordProfile',
                'postalCode',
                'preferredDataLocation',
                'preferredLanguage',
                'provisionedPlans',
                'proxyAddresses',
                'securityIdentifier',
                'showInAddressList',
                'signInSessionsValidFromDateTime',
                'state',
                'streetAddress',
                'surname',
                'usageLocation',
                'userPrincipalName',
                'userType',
                'mailboxSettings',
                'deviceEnrollmentLimit',
                'aboutMe',
                'birthday',
                'hireDate',
                'interests',
                'mySite',
                'pastProjects',
                'preferredName',
                'responsibilities',
                'schools',
                'skills',
                'appRoleAssignments',
                'createdObjects',
                'directReports',
                'licenseDetails',
                'manager',
                'memberOf',
                'oauth2PermissionGrants',
                'ownedDevices',
                'ownedObjects',
                'registeredDevices',
                'scopedRoleMemberOf',
                'transitiveMemberOf',
                'calendar',
                'calendarGroups',
                'calendars',
                'calendarView',
                'contactFolders',
                'contacts',
                'events',
                'inferenceClassification',
                'mailFolders',
                'messages',
                'outlook',
                'people',
                'drive',
                'drives',
                'followedSites',
                'extensions',
                'agreementAcceptances',
                'managedDevices',
                'managedAppRegistrations',
                'deviceManagementTroubleshootingEvents',
                'planner',
                'insights',
                'settings',
                'onenote',
                'photo',
                'photos',
                'activities',
                'onlineMeetings',
                'presence',
                'authentication',
                'chats',
                'joinedTeams',
                'teamwork',
                'todo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appRoleAssignments',
                'createdObjects',
                'directReports',
                'licenseDetails',
                'manager',
                'memberOf',
                'oauth2PermissionGrants',
                'ownedDevices',
                'ownedObjects',
                'registeredDevices',
                'scopedRoleMemberOf',
                'transitiveMemberOf',
                'calendar',
                'calendarGroups',
                'calendars',
                'calendarView',
                'contactFolders',
                'contacts',
                'events',
                'inferenceClassification',
                'mailFolders',
                'messages',
                'outlook',
                'people',
                'drive',
                'drives',
                'followedSites',
                'extensions',
                'agreementAcceptances',
                'managedDevices',
                'managedAppRegistrations',
                'deviceManagementTroubleshootingEvents',
                'planner',
                'insights',
                'settings',
                'onenote',
                'photo',
                'photos',
                'activities',
                'onlineMeetings',
                'presence',
                'authentication',
                'chats',
                'joinedTeams',
                'teamwork',
                'todo',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedUsersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printerShare-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedUsersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printerShare-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'deletedDateTime',
                'deletedDateTime desc',
                'accountEnabled',
                'accountEnabled desc',
                'ageGroup',
                'ageGroup desc',
                'assignedLicenses',
                'assignedLicenses desc',
                'assignedPlans',
                'assignedPlans desc',
                'authorizationInfo',
                'authorizationInfo desc',
                'businessPhones',
                'businessPhones desc',
                'city',
                'city desc',
                'companyName',
                'companyName desc',
                'consentProvidedForMinor',
                'consentProvidedForMinor desc',
                'country',
                'country desc',
                'createdDateTime',
                'createdDateTime desc',
                'creationType',
                'creationType desc',
                'department',
                'department desc',
                'displayName',
                'displayName desc',
                'employeeHireDate',
                'employeeHireDate desc',
                'employeeId',
                'employeeId desc',
                'employeeLeaveDateTime',
                'employeeLeaveDateTime desc',
                'employeeOrgData',
                'employeeOrgData desc',
                'employeeType',
                'employeeType desc',
                'externalUserState',
                'externalUserState desc',
                'externalUserStateChangeDateTime',
                'externalUserStateChangeDateTime desc',
                'faxNumber',
                'faxNumber desc',
                'givenName',
                'givenName desc',
                'identities',
                'identities desc',
                'imAddresses',
                'imAddresses desc',
                'isResourceAccount',
                'isResourceAccount desc',
                'jobTitle',
                'jobTitle desc',
                'lastPasswordChangeDateTime',
                'lastPasswordChangeDateTime desc',
                'legalAgeGroupClassification',
                'legalAgeGroupClassification desc',
                'licenseAssignmentStates',
                'licenseAssignmentStates desc',
                'mail',
                'mail desc',
                'mailNickname',
                'mailNickname desc',
                'mobilePhone',
                'mobilePhone desc',
                'officeLocation',
                'officeLocation desc',
                'onPremisesDistinguishedName',
                'onPremisesDistinguishedName desc',
                'onPremisesDomainName',
                'onPremisesDomainName desc',
                'onPremisesExtensionAttributes',
                'onPremisesExtensionAttributes desc',
                'onPremisesImmutableId',
                'onPremisesImmutableId desc',
                'onPremisesLastSyncDateTime',
                'onPremisesLastSyncDateTime desc',
                'onPremisesProvisioningErrors',
                'onPremisesProvisioningErrors desc',
                'onPremisesSamAccountName',
                'onPremisesSamAccountName desc',
                'onPremisesSecurityIdentifier',
                'onPremisesSecurityIdentifier desc',
                'onPremisesSyncEnabled',
                'onPremisesSyncEnabled desc',
                'onPremisesUserPrincipalName',
                'onPremisesUserPrincipalName desc',
                'otherMails',
                'otherMails desc',
                'passwordPolicies',
                'passwordPolicies desc',
                'passwordProfile',
                'passwordProfile desc',
                'postalCode',
                'postalCode desc',
                'preferredDataLocation',
                'preferredDataLocation desc',
                'preferredLanguage',
                'preferredLanguage desc',
                'provisionedPlans',
                'provisionedPlans desc',
                'proxyAddresses',
                'proxyAddresses desc',
                'securityIdentifier',
                'securityIdentifier desc',
                'showInAddressList',
                'showInAddressList desc',
                'signInSessionsValidFromDateTime',
                'signInSessionsValidFromDateTime desc',
                'state',
                'state desc',
                'streetAddress',
                'streetAddress desc',
                'surname',
                'surname desc',
                'usageLocation',
                'usageLocation desc',
                'userPrincipalName',
                'userPrincipalName desc',
                'userType',
                'userType desc',
                'mailboxSettings',
                'mailboxSettings desc',
                'deviceEnrollmentLimit',
                'deviceEnrollmentLimit desc',
                'aboutMe',
                'aboutMe desc',
                'birthday',
                'birthday desc',
                'hireDate',
                'hireDate desc',
                'interests',
                'interests desc',
                'mySite',
                'mySite desc',
                'pastProjects',
                'pastProjects desc',
                'preferredName',
                'preferredName desc',
                'responsibilities',
                'responsibilities desc',
                'schools',
                'schools desc',
                'skills',
                'skills desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintSharesPrinterShareIdAllowedUsersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printerShare-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintSharesPrinterShareIdAllowedUsersUserIdRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printerShare-id': Schema.String,
          'user-id': Schema.String,
          '@id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdPrinter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printerShare-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'capabilities',
                'defaults',
                'displayName',
                'isAcceptingJobs',
                'location',
                'manufacturer',
                'model',
                'status',
                'hasPhysicalDevice',
                'isShared',
                'lastSeenDateTime',
                'registeredDateTime',
                'jobs',
                'connectors',
                'shares',
                'taskTriggers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'jobs', 'connectors', 'shares', 'taskTriggers']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrinterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'createdBy',
                'createdBy desc',
                'displayName',
                'displayName desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'createdBy', 'displayName', 'tasks'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'tasks'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskDefinitionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintTaskDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskDefinitionSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printTaskDefinition-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'createdBy', 'displayName', 'tasks'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'tasks'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintTaskDefinitionsPrintTaskDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'printTaskDefinition-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintTaskDefinitionsPrintTaskDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printTaskDefinition-id': Schema.String,
          body: MicrosoftGraphPrintTaskDefinitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printTaskDefinition-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'parentUrl',
                'parentUrl desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'parentUrl', 'status', 'definition', 'trigger']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'definition', 'trigger'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintTaskDefinitionsPrintTaskDefinitionIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printTaskDefinition-id': Schema.String,
          body: MicrosoftGraphPrintTaskSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasksCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printTaskDefinition-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printTaskDefinition-id': Schema.String,
          'printTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'parentUrl', 'status', 'definition', 'trigger']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'definition', 'trigger'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'printTaskDefinition-id': Schema.String, 'printTask-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printTaskDefinition-id': Schema.String,
          'printTask-id': Schema.String,
          body: MicrosoftGraphPrintTaskSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskIdDefinition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printTaskDefinition-id': Schema.String,
          'printTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'createdBy', 'displayName', 'tasks'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'tasks'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskIdTrigger: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'printTaskDefinition-id': Schema.String,
          'printTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'event', 'definition'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'definition'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrintTaskTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
