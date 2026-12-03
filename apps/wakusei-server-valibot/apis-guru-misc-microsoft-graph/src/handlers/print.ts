import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphPrintCertificateSigningRequestSchema,
  MicrosoftGraphPrintConnectorSchema,
  MicrosoftGraphPrintOperationSchema,
  MicrosoftGraphPrintSchema,
  MicrosoftGraphPrintServiceSchema,
  MicrosoftGraphPrintTaskDefinitionSchema,
  MicrosoftGraphPrinterSchema,
  MicrosoftGraphPrinterShareSchema,
} from '../components'

export const getPrint = os
  .route({ method: 'GET', path: '/print', tags: ['print.print'], summary: 'Get print' })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrint = os
  .route({ method: 'PATCH', path: '/print', tags: ['print.print'], summary: 'Update print' })
  .input(MicrosoftGraphPrintSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintConnectors = os
  .route({
    method: 'GET',
    path: '/print/connectors',
    tags: ['print.printConnector'],
    summary: 'List printConnectors',
    description: 'Retrieve a list of print connectors.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrintConnectors = os
  .route({
    method: 'POST',
    path: '/print/connectors',
    tags: ['print.printConnector'],
    summary: 'Create new navigation property to connectors for print',
    successStatus: 201,
  })
  .input(MicrosoftGraphPrintConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintConnectorsCount = os
  .route({
    method: 'GET',
    path: '/print/connectors/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintConnectorsPrintConnectorId = os
  .route({
    method: 'GET',
    path: '/print/connectors/{printConnector-id}',
    tags: ['print.printConnector'],
    summary: 'Get connectors from print',
    description: 'The list of available print connectors.',
  })
  .input(
    v.object({
      'printConnector-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrintConnectorsPrintConnectorId = os
  .route({
    method: 'DELETE',
    path: '/print/connectors/{printConnector-id}',
    tags: ['print.printConnector'],
    summary: 'Delete navigation property connectors for print',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'printConnector-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrintConnectorsPrintConnectorId = os
  .route({
    method: 'PATCH',
    path: '/print/connectors/{printConnector-id}',
    tags: ['print.printConnector'],
    summary: 'Update the navigation property connectors in print',
  })
  .input(v.object({ 'printConnector-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintOperations = os
  .route({
    method: 'GET',
    path: '/print/operations',
    tags: ['print.printOperation'],
    summary: 'Get operations from print',
    description: 'The list of print long running operations.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'createdDateTime', 'status'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrintOperations = os
  .route({
    method: 'POST',
    path: '/print/operations',
    tags: ['print.printOperation'],
    summary: 'Create new navigation property to operations for print',
    successStatus: 201,
  })
  .input(MicrosoftGraphPrintOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintOperationsCount = os
  .route({
    method: 'GET',
    path: '/print/operations/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintOperationsPrintOperationId = os
  .route({
    method: 'GET',
    path: '/print/operations/{printOperation-id}',
    tags: ['print.printOperation'],
    summary: 'Get operations from print',
    description: 'The list of print long running operations.',
  })
  .input(
    v.object({
      'printOperation-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'createdDateTime', 'status'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrintOperationsPrintOperationId = os
  .route({
    method: 'DELETE',
    path: '/print/operations/{printOperation-id}',
    tags: ['print.printOperation'],
    summary: 'Delete navigation property operations for print',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'printOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrintOperationsPrintOperationId = os
  .route({
    method: 'PATCH',
    path: '/print/operations/{printOperation-id}',
    tags: ['print.printOperation'],
    summary: 'Update the navigation property operations in print',
  })
  .input(v.object({ 'printOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintPrinters = os
  .route({
    method: 'GET',
    path: '/print/printers',
    tags: ['print.printer'],
    summary: 'List printers',
    description: 'Retrieve the list of **printers** that are registered in the tenant.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'jobs', 'connectors', 'shares', 'taskTriggers'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrintPrinters = os
  .route({
    method: 'POST',
    path: '/print/printers',
    tags: ['print.printer'],
    summary: 'Create new navigation property to printers for print',
    successStatus: 201,
  })
  .input(MicrosoftGraphPrinterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintPrintersCount = os
  .route({
    method: 'GET',
    path: '/print/printers/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrintPrintersMicrosoftGraphCreate = os
  .route({
    method: 'POST',
    path: '/print/printers/microsoft.graph.create',
    tags: ['print.Actions'],
    summary: 'Invoke action create',
    description:
      'Create (register) a printer with the Universal Print service. This is a long-running operation and as such, it returns a printerCreateOperation that can be used to track and verify the registration of the printer. For help creating the required Certificate Signing Request (CSR) for creating printer, see the CSR generation code sample.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintPrintersPrinterId = os
  .route({
    method: 'GET',
    path: '/print/printers/{printer-id}',
    tags: ['print.printer'],
    summary: 'Get printers from print',
    description: 'The list of printers registered in the tenant.',
  })
  .input(
    v.object({
      'printer-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'jobs', 'connectors', 'shares', 'taskTriggers'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrintPrintersPrinterId = os
  .route({
    method: 'DELETE',
    path: '/print/printers/{printer-id}',
    tags: ['print.printer'],
    summary: 'Delete navigation property printers for print',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'printer-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrintPrintersPrinterId = os
  .route({
    method: 'PATCH',
    path: '/print/printers/{printer-id}',
    tags: ['print.printer'],
    summary: 'Update the navigation property printers in print',
  })
  .input(v.object({ 'printer-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintPrintersPrinterIdConnectors = os
  .route({
    method: 'GET',
    path: '/print/printers/{printer-id}/connectors',
    tags: ['print.printer'],
    summary: 'List printConnectors for a printer',
    description: 'Retrieve a list of printConnectors associated with the printer.',
  })
  .input(
    v.object({
      'printer-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintPrintersPrinterIdConnectorsCount = os
  .route({
    method: 'GET',
    path: '/print/printers/{printer-id}/connectors/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'printer-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintPrintersPrinterIdConnectorsPrintConnectorId = os
  .route({
    method: 'GET',
    path: '/print/printers/{printer-id}/connectors/{printConnector-id}',
    tags: ['print.printer'],
    summary: 'Get connectors from print',
    description: 'The connectors that are associated with the printer.',
  })
  .input(
    v.object({
      'printer-id': v.string(),
      'printConnector-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrintPrintersPrinterIdMicrosoftGraphRestoreFactoryDefaults = os
  .route({
    method: 'POST',
    path: '/print/printers/{printer-id}/microsoft.graph.restoreFactoryDefaults',
    tags: ['print.Actions'],
    summary: 'Invoke action restoreFactoryDefaults',
    description:
      "Restore a printer's default settings to the values specified by the manufacturer.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'printer-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintPrintersPrinterIdShares = os
  .route({
    method: 'GET',
    path: '/print/printers/{printer-id}/shares',
    tags: ['print.printer'],
    summary: 'List printerShares for a printer',
    description: 'Retrieve a list of printer shares associated with the printer.',
  })
  .input(
    v.object({
      'printer-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'jobs', 'allowedGroups', 'allowedUsers', 'printer'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintPrintersPrinterIdSharesCount = os
  .route({
    method: 'GET',
    path: '/print/printers/{printer-id}/shares/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'printer-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintPrintersPrinterIdSharesPrinterShareId = os
  .route({
    method: 'GET',
    path: '/print/printers/{printer-id}/shares/{printerShare-id}',
    tags: ['print.printer'],
    summary: 'Get shares from print',
    description:
      'The list of printerShares that are associated with the printer. Currently, only one printerShare can be associated with the printer. Read-only. Nullable.',
  })
  .input(
    v.object({
      'printer-id': v.string(),
      'printerShare-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'jobs', 'allowedGroups', 'allowedUsers', 'printer'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintPrintersPrinterIdTaskTriggers = os
  .route({
    method: 'GET',
    path: '/print/printers/{printer-id}/taskTriggers',
    tags: ['print.printer'],
    summary: 'List taskTriggers',
    description:
      'Retrieve a list of task triggers associated with the printer. The list of task triggers defines which tasks will be triggered as a result of events that occur during printing. For details about how to use this API to add pull printing support to Universal Print, see Extending Universal Print to support pull printing.',
  })
  .input(
    v.object({
      'printer-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'event', 'event desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'event', 'definition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'definition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrintPrintersPrinterIdTaskTriggers = os
  .route({
    method: 'POST',
    path: '/print/printers/{printer-id}/taskTriggers',
    tags: ['print.printer'],
    summary: 'Create printTaskTrigger',
    description:
      'Create a new task trigger on the specified printer. Currently, only **one** task trigger can be specified per printer, but this limit might be removed in the future. ',
    successStatus: 201,
  })
  .input(v.object({ 'printer-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintPrintersPrinterIdTaskTriggersCount = os
  .route({
    method: 'GET',
    path: '/print/printers/{printer-id}/taskTriggers/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'printer-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId = os
  .route({
    method: 'GET',
    path: '/print/printers/{printer-id}/taskTriggers/{printTaskTrigger-id}',
    tags: ['print.printer'],
    summary: 'Get taskTriggers from print',
    description: 'A list of task triggers that are associated with the printer.',
  })
  .input(
    v.object({
      'printer-id': v.string(),
      'printTaskTrigger-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'event', 'definition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'definition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId = os
  .route({
    method: 'DELETE',
    path: '/print/printers/{printer-id}/taskTriggers/{printTaskTrigger-id}',
    tags: ['print.printer'],
    summary: 'Delete navigation property taskTriggers for print',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'printer-id': v.string(), 'printTaskTrigger-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId = os
  .route({
    method: 'PATCH',
    path: '/print/printers/{printer-id}/taskTriggers/{printTaskTrigger-id}',
    tags: ['print.printer'],
    summary: 'Update the navigation property taskTriggers in print',
  })
  .input(v.object({ 'printer-id': v.string(), 'printTaskTrigger-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerIdDefinition = os
  .route({
    method: 'GET',
    path: '/print/printers/{printer-id}/taskTriggers/{printTaskTrigger-id}/definition',
    tags: ['print.printer'],
    summary: 'Get definition from print',
    description:
      'An abstract definition that will be used to create a printTask when triggered by a print event. Read-only.',
  })
  .input(
    v.object({
      'printer-id': v.string(),
      'printTaskTrigger-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'createdBy', 'displayName', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintServices = os
  .route({
    method: 'GET',
    path: '/print/services',
    tags: ['print.printService'],
    summary: 'List printServices',
    description:
      'Retrieve a list of **printService** objects that represent the services available to your tenant.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'endpoints'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'endpoints'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrintServices = os
  .route({
    method: 'POST',
    path: '/print/services',
    tags: ['print.printService'],
    summary: 'Create new navigation property to services for print',
    successStatus: 201,
  })
  .input(MicrosoftGraphPrintServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintServicesCount = os
  .route({
    method: 'GET',
    path: '/print/services/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintServicesPrintServiceId = os
  .route({
    method: 'GET',
    path: '/print/services/{printService-id}',
    tags: ['print.printService'],
    summary: 'Get services from print',
    description: 'The list of available Universal Print service endpoints.',
  })
  .input(
    v.object({
      'printService-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'endpoints'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'endpoints'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrintServicesPrintServiceId = os
  .route({
    method: 'DELETE',
    path: '/print/services/{printService-id}',
    tags: ['print.printService'],
    summary: 'Delete navigation property services for print',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'printService-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrintServicesPrintServiceId = os
  .route({
    method: 'PATCH',
    path: '/print/services/{printService-id}',
    tags: ['print.printService'],
    summary: 'Update the navigation property services in print',
  })
  .input(v.object({ 'printService-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintServicesPrintServiceIdEndpoints = os
  .route({
    method: 'GET',
    path: '/print/services/{printService-id}/endpoints',
    tags: ['print.printService'],
    summary: 'List endpoints',
    description: 'Retrieve a list of endpoints exposed by a print service.',
  })
  .input(
    v.object({
      'printService-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'id desc', 'displayName', 'displayName desc', 'uri', 'uri desc']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'displayName', 'uri'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrintServicesPrintServiceIdEndpoints = os
  .route({
    method: 'POST',
    path: '/print/services/{printService-id}/endpoints',
    tags: ['print.printService'],
    summary: 'Create new navigation property to endpoints for print',
    successStatus: 201,
  })
  .input(v.object({ 'printService-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintServicesPrintServiceIdEndpointsCount = os
  .route({
    method: 'GET',
    path: '/print/services/{printService-id}/endpoints/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'printService-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintServicesPrintServiceIdEndpointsPrintServiceEndpointId = os
  .route({
    method: 'GET',
    path: '/print/services/{printService-id}/endpoints/{printServiceEndpoint-id}',
    tags: ['print.printService'],
    summary: 'Get endpoints from print',
    description: 'Endpoints that can be used to access the service. Read-only. Nullable.',
  })
  .input(
    v.object({
      'printService-id': v.string(),
      'printServiceEndpoint-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'displayName', 'uri'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrintServicesPrintServiceIdEndpointsPrintServiceEndpointId = os
  .route({
    method: 'DELETE',
    path: '/print/services/{printService-id}/endpoints/{printServiceEndpoint-id}',
    tags: ['print.printService'],
    summary: 'Delete navigation property endpoints for print',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'printService-id': v.string(), 'printServiceEndpoint-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrintServicesPrintServiceIdEndpointsPrintServiceEndpointId = os
  .route({
    method: 'PATCH',
    path: '/print/services/{printService-id}/endpoints/{printServiceEndpoint-id}',
    tags: ['print.printService'],
    summary: 'Update the navigation property endpoints in print',
  })
  .input(v.object({ 'printService-id': v.string(), 'printServiceEndpoint-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintShares = os
  .route({
    method: 'GET',
    path: '/print/shares',
    tags: ['print.printerShare'],
    summary: 'List shares',
    description: 'Retrieve a list of **printerShares**.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'jobs', 'allowedGroups', 'allowedUsers', 'printer'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrintShares = os
  .route({
    method: 'POST',
    path: '/print/shares',
    tags: ['print.printerShare'],
    summary: 'Create printerShare',
    description: 'Create a new **printerShare** for the specified printer.',
    successStatus: 201,
  })
  .input(MicrosoftGraphPrinterShareSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintSharesCount = os
  .route({ method: 'GET', path: '/print/shares/$count', summary: 'Get the number of the resource' })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintSharesPrinterShareId = os
  .route({
    method: 'GET',
    path: '/print/shares/{printerShare-id}',
    tags: ['print.printerShare'],
    summary: 'Get shares from print',
    description: 'The list of printer shares registered in the tenant.',
  })
  .input(
    v.object({
      'printerShare-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'jobs', 'allowedGroups', 'allowedUsers', 'printer'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrintSharesPrinterShareId = os
  .route({
    method: 'DELETE',
    path: '/print/shares/{printerShare-id}',
    tags: ['print.printerShare'],
    summary: 'Delete navigation property shares for print',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'printerShare-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrintSharesPrinterShareId = os
  .route({
    method: 'PATCH',
    path: '/print/shares/{printerShare-id}',
    tags: ['print.printerShare'],
    summary: 'Update the navigation property shares in print',
  })
  .input(v.object({ 'printerShare-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintSharesPrinterShareIdAllowedGroups = os
  .route({
    method: 'GET',
    path: '/print/shares/{printerShare-id}/allowedGroups',
    tags: ['print.printerShare'],
    summary: 'List allowedGroups',
    description:
      'Retrieve a list of groups that have been granted access to submit print jobs to the associated printerShare.',
  })
  .input(
    v.object({
      'printerShare-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintSharesPrinterShareIdAllowedGroupsCount = os
  .route({
    method: 'GET',
    path: '/print/shares/{printerShare-id}/allowedGroups/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'printerShare-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintSharesPrinterShareIdAllowedGroupsRef = os
  .route({
    method: 'GET',
    path: '/print/shares/{printerShare-id}/allowedGroups/$ref',
    tags: ['print.printerShare'],
    summary: 'List allowedGroups',
    description:
      'Retrieve a list of groups that have been granted access to submit print jobs to the associated printerShare.',
  })
  .input(
    v.object({
      'printerShare-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrintSharesPrinterShareIdAllowedGroupsRef = os
  .route({
    method: 'POST',
    path: '/print/shares/{printerShare-id}/allowedGroups/$ref',
    tags: ['print.printerShare'],
    summary: 'Create new navigation property ref to allowedGroups for print',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'printerShare-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrintSharesPrinterShareIdAllowedGroupsGroupIdRef = os
  .route({
    method: 'DELETE',
    path: '/print/shares/{printerShare-id}/allowedGroups/{group-id}/$ref',
    tags: ['print.printerShare'],
    summary: 'Delete ref of navigation property allowedGroups for print',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'printerShare-id': v.string(),
      'group-id': v.string(),
      '@id': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintSharesPrinterShareIdAllowedUsers = os
  .route({
    method: 'GET',
    path: '/print/shares/{printerShare-id}/allowedUsers',
    tags: ['print.printerShare'],
    summary: 'List allowedUsers',
    description:
      'Retrieve a list of users who have been granted access to submit print jobs to the associated printerShare.',
  })
  .input(
    v.object({
      'printerShare-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintSharesPrinterShareIdAllowedUsersCount = os
  .route({
    method: 'GET',
    path: '/print/shares/{printerShare-id}/allowedUsers/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'printerShare-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintSharesPrinterShareIdAllowedUsersRef = os
  .route({
    method: 'GET',
    path: '/print/shares/{printerShare-id}/allowedUsers/$ref',
    tags: ['print.printerShare'],
    summary: 'List allowedUsers',
    description:
      'Retrieve a list of users who have been granted access to submit print jobs to the associated printerShare.',
  })
  .input(
    v.object({
      'printerShare-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrintSharesPrinterShareIdAllowedUsersRef = os
  .route({
    method: 'POST',
    path: '/print/shares/{printerShare-id}/allowedUsers/$ref',
    tags: ['print.printerShare'],
    summary: 'Create new navigation property ref to allowedUsers for print',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'printerShare-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrintSharesPrinterShareIdAllowedUsersUserIdRef = os
  .route({
    method: 'DELETE',
    path: '/print/shares/{printerShare-id}/allowedUsers/{user-id}/$ref',
    tags: ['print.printerShare'],
    summary: 'Delete ref of navigation property allowedUsers for print',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'printerShare-id': v.string(),
      'user-id': v.string(),
      '@id': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintSharesPrinterShareIdPrinter = os
  .route({
    method: 'GET',
    path: '/print/shares/{printerShare-id}/printer',
    tags: ['print.printerShare'],
    summary: 'Get printer from print',
    description: 'The printer that this printer share is related to.',
  })
  .input(
    v.object({
      'printerShare-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'jobs', 'connectors', 'shares', 'taskTriggers'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintTaskDefinitions = os
  .route({
    method: 'GET',
    path: '/print/taskDefinitions',
    tags: ['print.printTaskDefinition'],
    summary: 'List taskDefinitions',
    description:
      'Retrieve a list of task definitions that the requesting app defined in the tenant. For details about how to use this API to add pull printing support to Universal Print, see Extending Universal Print to support pull printing.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'createdBy', 'displayName', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrintTaskDefinitions = os
  .route({
    method: 'POST',
    path: '/print/taskDefinitions',
    tags: ['print.printTaskDefinition'],
    summary: 'Create printTaskDefinition',
    description:
      'Create a new task definition. For details about how to use this API to add pull printing support to Universal Print, see Extending Universal Print to support pull printing.',
    successStatus: 201,
  })
  .input(MicrosoftGraphPrintTaskDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintTaskDefinitionsCount = os
  .route({
    method: 'GET',
    path: '/print/taskDefinitions/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintTaskDefinitionsPrintTaskDefinitionId = os
  .route({
    method: 'GET',
    path: '/print/taskDefinitions/{printTaskDefinition-id}',
    tags: ['print.printTaskDefinition'],
    summary: 'Get taskDefinitions from print',
    description:
      'List of abstract definition for a task that can be triggered when various events occur within Universal Print.',
  })
  .input(
    v.object({
      'printTaskDefinition-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'createdBy', 'displayName', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrintTaskDefinitionsPrintTaskDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/print/taskDefinitions/{printTaskDefinition-id}',
    tags: ['print.printTaskDefinition'],
    summary: 'Delete navigation property taskDefinitions for print',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'printTaskDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrintTaskDefinitionsPrintTaskDefinitionId = os
  .route({
    method: 'PATCH',
    path: '/print/taskDefinitions/{printTaskDefinition-id}',
    tags: ['print.printTaskDefinition'],
    summary: 'Update the navigation property taskDefinitions in print',
  })
  .input(v.object({ 'printTaskDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintTaskDefinitionsPrintTaskDefinitionIdTasks = os
  .route({
    method: 'GET',
    path: '/print/taskDefinitions/{printTaskDefinition-id}/tasks',
    tags: ['print.printTaskDefinition'],
    summary: 'List tasks',
    description:
      'Retrieve a list of tasks associated with a task definition. For details about how to use this API to add pull printing support to Universal Print, see Extending Universal Print to support pull printing.',
  })
  .input(
    v.object({
      'printTaskDefinition-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'id desc', 'parentUrl', 'parentUrl desc', 'status', 'status desc']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'parentUrl', 'status', 'definition', 'trigger'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'definition', 'trigger'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrintTaskDefinitionsPrintTaskDefinitionIdTasks = os
  .route({
    method: 'POST',
    path: '/print/taskDefinitions/{printTaskDefinition-id}/tasks',
    tags: ['print.printTaskDefinition'],
    summary: 'Create new navigation property to tasks for print',
    successStatus: 201,
  })
  .input(v.object({ 'printTaskDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintTaskDefinitionsPrintTaskDefinitionIdTasksCount = os
  .route({
    method: 'GET',
    path: '/print/taskDefinitions/{printTaskDefinition-id}/tasks/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'printTaskDefinition-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId = os
  .route({
    method: 'GET',
    path: '/print/taskDefinitions/{printTaskDefinition-id}/tasks/{printTask-id}',
    tags: ['print.printTaskDefinition'],
    summary: 'Get tasks from print',
    description:
      'A list of tasks that have been created based on this definition. The list includes currently running tasks and recently completed tasks. Read-only.',
  })
  .input(
    v.object({
      'printTaskDefinition-id': v.string(),
      'printTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'parentUrl', 'status', 'definition', 'trigger'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'definition', 'trigger'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId = os
  .route({
    method: 'DELETE',
    path: '/print/taskDefinitions/{printTaskDefinition-id}/tasks/{printTask-id}',
    tags: ['print.printTaskDefinition'],
    summary: 'Delete navigation property tasks for print',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'printTaskDefinition-id': v.string(), 'printTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId = os
  .route({
    method: 'PATCH',
    path: '/print/taskDefinitions/{printTaskDefinition-id}/tasks/{printTask-id}',
    tags: ['print.printTaskDefinition'],
    summary: 'Update the navigation property tasks in print',
  })
  .input(v.object({ 'printTaskDefinition-id': v.string(), 'printTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskIdDefinition = os
  .route({
    method: 'GET',
    path: '/print/taskDefinitions/{printTaskDefinition-id}/tasks/{printTask-id}/definition',
    tags: ['print.printTaskDefinition'],
    summary: 'Get definition from print',
    description: 'The printTaskDefinition that was used to create this task. Read-only.',
  })
  .input(
    v.object({
      'printTaskDefinition-id': v.string(),
      'printTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'createdBy', 'displayName', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskIdTrigger = os
  .route({
    method: 'GET',
    path: '/print/taskDefinitions/{printTaskDefinition-id}/tasks/{printTask-id}/trigger',
    tags: ['print.printTaskDefinition'],
    summary: 'Get trigger from print',
    description: "The printTaskTrigger that triggered this task's execution. Read-only.",
  })
  .input(
    v.object({
      'printTaskDefinition-id': v.string(),
      'printTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'event', 'definition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'definition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
