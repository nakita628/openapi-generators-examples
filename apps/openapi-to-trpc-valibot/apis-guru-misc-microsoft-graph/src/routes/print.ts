import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
                'settings',
                'connectors',
                'operations',
                'printers',
                'services',
                'shares',
                'taskDefinitions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'connectors',
                'operations',
                'printers',
                'services',
                'shares',
                'taskDefinitions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPrintSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrint: t.procedure
    .input(MicrosoftGraphPrintSchema)
    .output(MicrosoftGraphPrintSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintConnectors: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'appVersion',
                'displayName',
                'fullyQualifiedDomainName',
                'location',
                'operatingSystem',
                'registeredDateTime',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPrintConnectorCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintConnectors: t.procedure
    .input(MicrosoftGraphPrintConnectorSchema)
    .output(MicrosoftGraphPrintConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintConnectorsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintConnectorsPrintConnectorId: t.procedure
    .input(
      v.object({
        'printConnector-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'appVersion',
                'displayName',
                'fullyQualifiedDomainName',
                'location',
                'operatingSystem',
                'registeredDateTime',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintConnectorsPrintConnectorId: t.procedure
    .input(v.object({ 'printConnector-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintConnectorsPrintConnectorId: t.procedure
    .input(v.object({ 'printConnector-id': v.string(), body: MicrosoftGraphPrintConnectorSchema }))
    .output(MicrosoftGraphPrintConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintOperations: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'createdDateTime',
                'createdDateTime desc',
                'status',
                'status desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'createdDateTime', 'status'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPrintOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintOperations: t.procedure
    .input(MicrosoftGraphPrintOperationSchema)
    .output(MicrosoftGraphPrintOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintOperationsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintOperationsPrintOperationId: t.procedure
    .input(
      v.object({
        'printOperation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'createdDateTime', 'status'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintOperationsPrintOperationId: t.procedure
    .input(v.object({ 'printOperation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintOperationsPrintOperationId: t.procedure
    .input(v.object({ 'printOperation-id': v.string(), body: MicrosoftGraphPrintOperationSchema }))
    .output(MicrosoftGraphPrintOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrinters: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'jobs', 'connectors', 'shares', 'taskTriggers'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPrinterCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintPrinters: t.procedure
    .input(MicrosoftGraphPrinterSchema)
    .output(MicrosoftGraphPrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintPrintersMicrosoftGraphCreate: t.procedure
    .input(
      v.object({
        certificateSigningRequest: v.optional(MicrosoftGraphPrintCertificateSigningRequestSchema),
        connectorId: v.optional(v.nullable(v.string())),
        displayName: v.optional(v.string()),
        hasPhysicalDevice: v.optional(v.nullable(v.boolean()), false),
        manufacturer: v.optional(v.string()),
        model: v.optional(v.string()),
        physicalDeviceId: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterId: t.procedure
    .input(
      v.object({
        'printer-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'jobs', 'connectors', 'shares', 'taskTriggers'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrinterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintPrintersPrinterId: t.procedure
    .input(v.object({ 'printer-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintPrintersPrinterId: t.procedure
    .input(v.object({ 'printer-id': v.string(), body: MicrosoftGraphPrinterSchema }))
    .output(MicrosoftGraphPrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdConnectors: t.procedure
    .input(
      v.object({
        'printer-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'appVersion',
                'displayName',
                'fullyQualifiedDomainName',
                'location',
                'operatingSystem',
                'registeredDateTime',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintConnectorCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdConnectorsCount: t.procedure
    .input(
      v.object({
        'printer-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdConnectorsPrintConnectorId: t.procedure
    .input(
      v.object({
        'printer-id': v.string(),
        'printConnector-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'appVersion',
                'displayName',
                'fullyQualifiedDomainName',
                'location',
                'operatingSystem',
                'registeredDateTime',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintPrintersPrinterIdMicrosoftGraphRestoreFactoryDefaults: t.procedure
    .input(v.object({ 'printer-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdShares: t.procedure
    .input(
      v.object({
        'printer-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'jobs', 'allowedGroups', 'allowedUsers', 'printer'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrinterShareCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdSharesCount: t.procedure
    .input(
      v.object({
        'printer-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdSharesPrinterShareId: t.procedure
    .input(
      v.object({
        'printer-id': v.string(),
        'printerShare-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'jobs', 'allowedGroups', 'allowedUsers', 'printer'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrinterShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdTaskTriggers: t.procedure
    .input(
      v.object({
        'printer-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc', 'event', 'event desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'event', 'definition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'definition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintTaskTriggerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintPrintersPrinterIdTaskTriggers: t.procedure
    .input(v.object({ 'printer-id': v.string(), body: MicrosoftGraphPrintTaskTriggerSchema }))
    .output(MicrosoftGraphPrintTaskTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdTaskTriggersCount: t.procedure
    .input(
      v.object({
        'printer-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId: t.procedure
    .input(
      v.object({
        'printer-id': v.string(),
        'printTaskTrigger-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'event', 'definition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'definition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintTaskTriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId: t.procedure
    .input(v.object({ 'printer-id': v.string(), 'printTaskTrigger-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId: t.procedure
    .input(
      v.object({
        'printer-id': v.string(),
        'printTaskTrigger-id': v.string(),
        body: MicrosoftGraphPrintTaskTriggerSchema,
      }),
    )
    .output(MicrosoftGraphPrintTaskTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerIdDefinition: t.procedure
    .input(
      v.object({
        'printer-id': v.string(),
        'printTaskTrigger-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'createdBy', 'displayName', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintTaskDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServices: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(v.picklist(['id', 'id desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'endpoints'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'endpoints'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPrintServiceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintServices: t.procedure
    .input(MicrosoftGraphPrintServiceSchema)
    .output(MicrosoftGraphPrintServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesPrintServiceId: t.procedure
    .input(
      v.object({
        'printService-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'endpoints'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'endpoints'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintServicesPrintServiceId: t.procedure
    .input(v.object({ 'printService-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintServicesPrintServiceId: t.procedure
    .input(v.object({ 'printService-id': v.string(), body: MicrosoftGraphPrintServiceSchema }))
    .output(MicrosoftGraphPrintServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesPrintServiceIdEndpoints: t.procedure
    .input(
      v.object({
        'printService-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'id desc', 'displayName', 'displayName desc', 'uri', 'uri desc']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'uri'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintServiceEndpointCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintServicesPrintServiceIdEndpoints: t.procedure
    .input(
      v.object({ 'printService-id': v.string(), body: MicrosoftGraphPrintServiceEndpointSchema }),
    )
    .output(MicrosoftGraphPrintServiceEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesPrintServiceIdEndpointsCount: t.procedure
    .input(
      v.object({
        'printService-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintServicesPrintServiceIdEndpointsPrintServiceEndpointId: t.procedure
    .input(
      v.object({
        'printService-id': v.string(),
        'printServiceEndpoint-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'uri'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintServiceEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintServicesPrintServiceIdEndpointsPrintServiceEndpointId: t.procedure
    .input(v.object({ 'printService-id': v.string(), 'printServiceEndpoint-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintServicesPrintServiceIdEndpointsPrintServiceEndpointId: t.procedure
    .input(
      v.object({
        'printService-id': v.string(),
        'printServiceEndpoint-id': v.string(),
        body: MicrosoftGraphPrintServiceEndpointSchema,
      }),
    )
    .output(MicrosoftGraphPrintServiceEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintShares: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'jobs', 'allowedGroups', 'allowedUsers', 'printer'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPrinterShareCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintShares: t.procedure
    .input(MicrosoftGraphPrinterShareSchema)
    .output(MicrosoftGraphPrinterShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareId: t.procedure
    .input(
      v.object({
        'printerShare-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'jobs', 'allowedGroups', 'allowedUsers', 'printer'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrinterShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintSharesPrinterShareId: t.procedure
    .input(v.object({ 'printerShare-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintSharesPrinterShareId: t.procedure
    .input(v.object({ 'printerShare-id': v.string(), body: MicrosoftGraphPrinterShareSchema }))
    .output(MicrosoftGraphPrinterShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedGroups: t.procedure
    .input(
      v.object({
        'printerShare-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedGroupsCount: t.procedure
    .input(
      v.object({
        'printerShare-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedGroupsRef: t.procedure
    .input(
      v.object({
        'printerShare-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintSharesPrinterShareIdAllowedGroupsRef: t.procedure
    .input(v.object({ 'printerShare-id': v.string(), '@odata.id': v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintSharesPrinterShareIdAllowedGroupsGroupIdRef: t.procedure
    .input(
      v.object({
        'printerShare-id': v.string(),
        'group-id': v.string(),
        '@id': v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedUsers: t.procedure
    .input(
      v.object({
        'printerShare-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedUsersCount: t.procedure
    .input(
      v.object({
        'printerShare-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdAllowedUsersRef: t.procedure
    .input(
      v.object({
        'printerShare-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintSharesPrinterShareIdAllowedUsersRef: t.procedure
    .input(v.object({ 'printerShare-id': v.string(), '@odata.id': v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintSharesPrinterShareIdAllowedUsersUserIdRef: t.procedure
    .input(
      v.object({
        'printerShare-id': v.string(),
        'user-id': v.string(),
        '@id': v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintSharesPrinterShareIdPrinter: t.procedure
    .input(
      v.object({
        'printerShare-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'jobs', 'connectors', 'shares', 'taskTriggers'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrinterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'createdBy',
                'createdBy desc',
                'displayName',
                'displayName desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'createdBy', 'displayName', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPrintTaskDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintTaskDefinitions: t.procedure
    .input(MicrosoftGraphPrintTaskDefinitionSchema)
    .output(MicrosoftGraphPrintTaskDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionId: t.procedure
    .input(
      v.object({
        'printTaskDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'createdBy', 'displayName', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintTaskDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintTaskDefinitionsPrintTaskDefinitionId: t.procedure
    .input(v.object({ 'printTaskDefinition-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintTaskDefinitionsPrintTaskDefinitionId: t.procedure
    .input(
      v.object({
        'printTaskDefinition-id': v.string(),
        body: MicrosoftGraphPrintTaskDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphPrintTaskDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasks: t.procedure
    .input(
      v.object({
        'printTaskDefinition-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'id desc', 'parentUrl', 'parentUrl desc', 'status', 'status desc']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'parentUrl', 'status', 'definition', 'trigger'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'definition', 'trigger'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintTaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrintTaskDefinitionsPrintTaskDefinitionIdTasks: t.procedure
    .input(v.object({ 'printTaskDefinition-id': v.string(), body: MicrosoftGraphPrintTaskSchema }))
    .output(MicrosoftGraphPrintTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasksCount: t.procedure
    .input(
      v.object({
        'printTaskDefinition-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId: t.procedure
    .input(
      v.object({
        'printTaskDefinition-id': v.string(),
        'printTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'parentUrl', 'status', 'definition', 'trigger'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'definition', 'trigger'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId: t.procedure
    .input(v.object({ 'printTaskDefinition-id': v.string(), 'printTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId: t.procedure
    .input(
      v.object({
        'printTaskDefinition-id': v.string(),
        'printTask-id': v.string(),
        body: MicrosoftGraphPrintTaskSchema,
      }),
    )
    .output(MicrosoftGraphPrintTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskIdDefinition: t.procedure
    .input(
      v.object({
        'printTaskDefinition-id': v.string(),
        'printTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'createdBy', 'displayName', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintTaskDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskIdTrigger: t.procedure
    .input(
      v.object({
        'printTaskDefinition-id': v.string(),
        'printTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'event', 'definition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'definition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPrintTaskTriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
