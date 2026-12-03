import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphAdministrativeUnitSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphDirectorySchema,
  MicrosoftGraphIdentityProviderBaseSchema,
} from '../components'

export const getDirectory = os
  .route({
    method: 'GET',
    path: '/directory',
    tags: ['directory.directory'],
    summary: 'Get directory',
  })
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
            v.picklist(['id', 'administrativeUnits', 'deletedItems', 'federationConfigurations']),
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
            v.picklist(['*', 'administrativeUnits', 'deletedItems', 'federationConfigurations']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDirectory = os
  .route({
    method: 'PATCH',
    path: '/directory',
    tags: ['directory.directory'],
    summary: 'Update directory',
  })
  .input(MicrosoftGraphDirectorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnits = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits',
    tags: ['directory.administrativeUnit'],
    summary: 'List administrativeUnits',
    description: 'Retrieve a list of administrativeUnit objects.',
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
              'deletedDateTime',
              'deletedDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'visibility',
              'visibility desc',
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
              'description',
              'displayName',
              'visibility',
              'members',
              'scopedRoleMembers',
              'extensions',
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
          v.array(v.picklist(['*', 'members', 'scopedRoleMembers', 'extensions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDirectoryAdministrativeUnits = os
  .route({
    method: 'POST',
    path: '/directory/administrativeUnits',
    tags: ['directory.administrativeUnit'],
    summary: 'Create administrativeUnit',
    description: 'Use this API to create a new administrativeUnit.',
    successStatus: 201,
  })
  .input(MicrosoftGraphAdministrativeUnitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsCount = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/microsoft.graph.delta()',
    tags: ['directory.Functions'],
    summary: 'Invoke function delta',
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
              'description',
              'displayName',
              'visibility',
              'members',
              'scopedRoleMembers',
              'extensions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'visibility',
              'visibility desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitId = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}',
    tags: ['directory.administrativeUnit'],
    summary: 'Get administrativeUnits from directory',
    description: 'Conceptual container for user and group directory objects.',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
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
              'description',
              'displayName',
              'visibility',
              'members',
              'scopedRoleMembers',
              'extensions',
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
          v.array(v.picklist(['*', 'members', 'scopedRoleMembers', 'extensions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDirectoryAdministrativeUnitsAdministrativeUnitId = os
  .route({
    method: 'DELETE',
    path: '/directory/administrativeUnits/{administrativeUnit-id}',
    tags: ['directory.administrativeUnit'],
    summary: 'Delete navigation property administrativeUnits for directory',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'administrativeUnit-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDirectoryAdministrativeUnitsAdministrativeUnitId = os
  .route({
    method: 'PATCH',
    path: '/directory/administrativeUnits/{administrativeUnit-id}',
    tags: ['directory.administrativeUnit'],
    summary: 'Update the navigation property administrativeUnits in directory',
  })
  .input(v.object({ 'administrativeUnit-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdExtensions = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/extensions',
    tags: ['directory.administrativeUnit'],
    summary: 'Get extensions from directory',
    description:
      'The collection of open extensions defined for this administrative unit. Nullable.',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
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
          v.array(v.literal('id')),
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

export const postDirectoryAdministrativeUnitsAdministrativeUnitIdExtensions = os
  .route({
    method: 'POST',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/extensions',
    tags: ['directory.administrativeUnit'],
    summary: 'Create new navigation property to extensions for directory',
    successStatus: 201,
  })
  .input(v.object({ 'administrativeUnit-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdExtensionsCount = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/extensions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdExtensionsExtensionId = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/extensions/{extension-id}',
    tags: ['directory.administrativeUnit'],
    summary: 'Get extensions from directory',
    description:
      'The collection of open extensions defined for this administrative unit. Nullable.',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
      'extension-id': v.string(),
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
          v.array(v.literal('id')),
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

export const deleteDirectoryAdministrativeUnitsAdministrativeUnitIdExtensionsExtensionId = os
  .route({
    method: 'DELETE',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/extensions/{extension-id}',
    tags: ['directory.administrativeUnit'],
    summary: 'Delete navigation property extensions for directory',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'administrativeUnit-id': v.string(), 'extension-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDirectoryAdministrativeUnitsAdministrativeUnitIdExtensionsExtensionId = os
  .route({
    method: 'PATCH',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/extensions/{extension-id}',
    tags: ['directory.administrativeUnit'],
    summary: 'Update the navigation property extensions in directory',
  })
  .input(v.object({ 'administrativeUnit-id': v.string(), 'extension-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembers = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/members',
    tags: ['directory.administrativeUnit'],
    summary: 'Get members from directory',
    description: 'Users and groups that are members of this administrative unit. Supports $expand.',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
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
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersCount = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/members/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersRef = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/members/$ref',
    tags: ['directory.administrativeUnit'],
    summary: 'Get ref of members from directory',
    description: 'Users and groups that are members of this administrative unit. Supports $expand.',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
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
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDirectoryAdministrativeUnitsAdministrativeUnitIdMembersRef = os
  .route({
    method: 'POST',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/members/$ref',
    tags: ['directory.administrativeUnit'],
    summary: 'Add a member',
    description:
      "Use this API to add a member (user, group, or device) to an administrative unit. Currently it's only possible to add one member at a time to an administrative unit.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'administrativeUnit-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersMicrosoftGraphApplication =
  os
    .route({
      method: 'GET',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/members/microsoft.graph.application',
      tags: ['directoryObject.application'],
      summary:
        'Get the items of type microsoft.graph.application in the microsoft.graph.directoryObject collection',
    })
    .input(
      v.object({
        'administrativeUnit-id': v.string(),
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
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersMicrosoftGraphApplicationCount =
  os
    .route({
      method: 'GET',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/members/microsoft.graph.application/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'administrativeUnit-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersMicrosoftGraphDevice = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/members/microsoft.graph.device',
    tags: ['directoryObject.device'],
    summary:
      'Get the items of type microsoft.graph.device in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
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
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersMicrosoftGraphDeviceCount =
  os
    .route({
      method: 'GET',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/members/microsoft.graph.device/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'administrativeUnit-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/members/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary:
      'Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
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
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersMicrosoftGraphGroupCount = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/members/microsoft.graph.group/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersMicrosoftGraphOrgContact = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/members/microsoft.graph.orgContact',
    tags: ['directoryObject.orgContact'],
    summary:
      'Get the items of type microsoft.graph.orgContact in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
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
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersMicrosoftGraphOrgContactCount =
  os
    .route({
      method: 'GET',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/members/microsoft.graph.orgContact/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'administrativeUnit-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersMicrosoftGraphServicePrincipal =
  os
    .route({
      method: 'GET',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/members/microsoft.graph.servicePrincipal',
      tags: ['directoryObject.servicePrincipal'],
      summary:
        'Get the items of type microsoft.graph.servicePrincipal in the microsoft.graph.directoryObject collection',
    })
    .input(
      v.object({
        'administrativeUnit-id': v.string(),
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
            v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersMicrosoftGraphServicePrincipalCount =
  os
    .route({
      method: 'GET',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/members/microsoft.graph.servicePrincipal/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'administrativeUnit-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/members/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary:
      'Get the items of type microsoft.graph.user in the microsoft.graph.directoryObject collection',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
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
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersMicrosoftGraphUserCount = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/members/microsoft.graph.user/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDirectoryAdministrativeUnitsAdministrativeUnitIdMembersDirectoryObjectIdRef = os
  .route({
    method: 'DELETE',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/members/{directoryObject-id}/$ref',
    tags: ['directory.administrativeUnit'],
    summary: 'Delete ref of navigation property members for directory',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
      'directoryObject-id': v.string(),
      '@id': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersDirectoryObjectIdMicrosoftGraphApplication =
  os
    .route({
      method: 'GET',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/members/{directoryObject-id}/microsoft.graph.application',
      tags: ['directoryObject.application'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.application',
    })
    .input(
      v.object({
        'administrativeUnit-id': v.string(),
        'directoryObject-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersDirectoryObjectIdMicrosoftGraphDevice =
  os
    .route({
      method: 'GET',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/members/{directoryObject-id}/microsoft.graph.device',
      tags: ['directoryObject.device'],
      summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.device',
    })
    .input(
      v.object({
        'administrativeUnit-id': v.string(),
        'directoryObject-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersDirectoryObjectIdMicrosoftGraphGroup =
  os
    .route({
      method: 'GET',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/members/{directoryObject-id}/microsoft.graph.group',
      tags: ['directoryObject.group'],
      summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.group',
    })
    .input(
      v.object({
        'administrativeUnit-id': v.string(),
        'directoryObject-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersDirectoryObjectIdMicrosoftGraphOrgContact =
  os
    .route({
      method: 'GET',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/members/{directoryObject-id}/microsoft.graph.orgContact',
      tags: ['directoryObject.orgContact'],
      summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.orgContact',
    })
    .input(
      v.object({
        'administrativeUnit-id': v.string(),
        'directoryObject-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersDirectoryObjectIdMicrosoftGraphServicePrincipal =
  os
    .route({
      method: 'GET',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/members/{directoryObject-id}/microsoft.graph.servicePrincipal',
      tags: ['directoryObject.servicePrincipal'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.servicePrincipal',
    })
    .input(
      v.object({
        'administrativeUnit-id': v.string(),
        'directoryObject-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdMembersDirectoryObjectIdMicrosoftGraphUser =
  os
    .route({
      method: 'GET',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/members/{directoryObject-id}/microsoft.graph.user',
      tags: ['directoryObject.user'],
      summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.user',
    })
    .input(
      v.object({
        'administrativeUnit-id': v.string(),
        'directoryObject-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdScopedRoleMembers = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/scopedRoleMembers',
    tags: ['directory.administrativeUnit'],
    summary: 'List scopedRoleMembers',
    description:
      'List Azure Active Directory (Azure AD) role assignments with administrative unit scope.',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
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
              'administrativeUnitId',
              'administrativeUnitId desc',
              'roleId',
              'roleId desc',
              'roleMemberInfo',
              'roleMemberInfo desc',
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
          v.array(v.picklist(['id', 'administrativeUnitId', 'roleId', 'roleMemberInfo'])),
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

export const postDirectoryAdministrativeUnitsAdministrativeUnitIdScopedRoleMembers = os
  .route({
    method: 'POST',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/scopedRoleMembers',
    tags: ['directory.administrativeUnit'],
    summary: 'Add a scopedRoleMember',
    description:
      'Assign an Azure Active Directory (Azure AD) role with administrative unit scope. For a list of roles that can be assigned with administrative unit scope, see Assign Azure AD roles with administrative unit scope.',
    successStatus: 201,
  })
  .input(v.object({ 'administrativeUnit-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdScopedRoleMembersCount = os
  .route({
    method: 'GET',
    path: '/directory/administrativeUnits/{administrativeUnit-id}/scopedRoleMembers/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'administrativeUnit-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryAdministrativeUnitsAdministrativeUnitIdScopedRoleMembersScopedRoleMembershipId =
  os
    .route({
      method: 'GET',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/scopedRoleMembers/{scopedRoleMembership-id}',
      tags: ['directory.administrativeUnit'],
      summary: 'Get scopedRoleMembers from directory',
      description: 'Scoped-role members of this administrative unit.',
    })
    .input(
      v.object({
        'administrativeUnit-id': v.string(),
        'scopedRoleMembership-id': v.string(),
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
            v.array(v.picklist(['id', 'administrativeUnitId', 'roleId', 'roleMemberInfo'])),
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

export const deleteDirectoryAdministrativeUnitsAdministrativeUnitIdScopedRoleMembersScopedRoleMembershipId =
  os
    .route({
      method: 'DELETE',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/scopedRoleMembers/{scopedRoleMembership-id}',
      tags: ['directory.administrativeUnit'],
      summary: 'Delete navigation property scopedRoleMembers for directory',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'administrativeUnit-id': v.string(), 'scopedRoleMembership-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDirectoryAdministrativeUnitsAdministrativeUnitIdScopedRoleMembersScopedRoleMembershipId =
  os
    .route({
      method: 'PATCH',
      path: '/directory/administrativeUnits/{administrativeUnit-id}/scopedRoleMembers/{scopedRoleMembership-id}',
      tags: ['directory.administrativeUnit'],
      summary: 'Update the navigation property scopedRoleMembers in directory',
    })
    .input(v.object({ 'administrativeUnit-id': v.string(), 'scopedRoleMembership-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryDeletedItems = os
  .route({
    method: 'GET',
    path: '/directory/deletedItems',
    tags: ['directory.directoryObject'],
    summary: 'Get deletedItems from directory',
    description: 'Recently deleted items. Read-only. Nullable.',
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
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const postDirectoryDeletedItems = os
  .route({
    method: 'POST',
    path: '/directory/deletedItems',
    tags: ['directory.directoryObject'],
    summary: 'Create new navigation property to deletedItems for directory',
    successStatus: 201,
  })
  .input(MicrosoftGraphDirectoryObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryDeletedItemsCount = os
  .route({
    method: 'GET',
    path: '/directory/deletedItems/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryDeletedItemsMicrosoftGraphApplication = os
  .route({
    method: 'GET',
    path: '/directory/deletedItems/microsoft.graph.application',
    tags: ['directoryObject.application'],
    summary:
      'Get the items of type microsoft.graph.application in the microsoft.graph.directoryObject collection',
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
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryDeletedItemsMicrosoftGraphApplicationCount = os
  .route({
    method: 'GET',
    path: '/directory/deletedItems/microsoft.graph.application/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDirectoryDeletedItemsMicrosoftGraphGetAvailableExtensionProperties = os
  .route({
    method: 'POST',
    path: '/directory/deletedItems/microsoft.graph.getAvailableExtensionProperties',
    tags: ['directory.Actions'],
    summary: 'Invoke action getAvailableExtensionProperties',
    description:
      'Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization',
    successStatus: 201,
  })
  .input(v.object({ isSyncedFromOnPremises: v.optional(v.nullable(v.boolean()), false) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDirectoryDeletedItemsMicrosoftGraphGetByIds = os
  .route({
    method: 'POST',
    path: '/directory/deletedItems/microsoft.graph.getByIds',
    tags: ['directory.Actions'],
    summary: 'Invoke action getByIds',
    description:
      'Return the directory objects specified in a list of IDs. Some common uses for this function are to:',
    successStatus: 201,
  })
  .input(v.partial(v.object({ ids: v.array(v.string()), types: v.array(v.nullable(v.string())) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryDeletedItemsMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/directory/deletedItems/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary:
      'Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection',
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
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryDeletedItemsMicrosoftGraphGroupCount = os
  .route({
    method: 'GET',
    path: '/directory/deletedItems/microsoft.graph.group/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryDeletedItemsMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/directory/deletedItems/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary:
      'Get the items of type microsoft.graph.user in the microsoft.graph.directoryObject collection',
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
          v.array(v.picklist(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc'])),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryDeletedItemsMicrosoftGraphUserCount = os
  .route({
    method: 'GET',
    path: '/directory/deletedItems/microsoft.graph.user/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDirectoryDeletedItemsMicrosoftGraphValidateProperties = os
  .route({
    method: 'POST',
    path: '/directory/deletedItems/microsoft.graph.validateProperties',
    tags: ['directory.Actions'],
    summary: 'Invoke action validateProperties',
    description:
      "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        displayName: v.nullable(v.string()),
        entityType: v.nullable(v.string()),
        mailNickname: v.nullable(v.string()),
        onBehalfOfUserId: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryDeletedItemsDirectoryObjectId = os
  .route({
    method: 'GET',
    path: '/directory/deletedItems/{directoryObject-id}',
    tags: ['directory.directoryObject'],
    summary: 'Get deletedItems from directory',
    description: 'Recently deleted items. Read-only. Nullable.',
  })
  .input(
    v.object({
      'directoryObject-id': v.string(),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const deleteDirectoryDeletedItemsDirectoryObjectId = os
  .route({
    method: 'DELETE',
    path: '/directory/deletedItems/{directoryObject-id}',
    tags: ['directory.directoryObject'],
    summary: 'Delete navigation property deletedItems for directory',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'directoryObject-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDirectoryDeletedItemsDirectoryObjectId = os
  .route({
    method: 'PATCH',
    path: '/directory/deletedItems/{directoryObject-id}',
    tags: ['directory.directoryObject'],
    summary: 'Update the navigation property deletedItems in directory',
  })
  .input(v.object({ 'directoryObject-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryDeletedItemsDirectoryObjectIdMicrosoftGraphApplication = os
  .route({
    method: 'GET',
    path: '/directory/deletedItems/{directoryObject-id}/microsoft.graph.application',
    tags: ['directoryObject.application'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.application',
  })
  .input(
    v.object({
      'directoryObject-id': v.string(),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const postDirectoryDeletedItemsDirectoryObjectIdMicrosoftGraphCheckMemberGroups = os
  .route({
    method: 'POST',
    path: '/directory/deletedItems/{directoryObject-id}/microsoft.graph.checkMemberGroups',
    tags: ['directory.Actions'],
    summary: 'Invoke action checkMemberGroups',
    description:
      'Check for membership in a specified list of group IDs, and return from that list those groups (identified by IDs) of which the specified user, group, service principal, organizational contact, device, or directory object is a member. This function is transitive. You can check up to a maximum of 20 groups per request. This function supports all groups provisioned in Azure AD. Because Microsoft 365 groups cannot contain other groups, membership in a Microsoft 365 group is always direct.',
    successStatus: 201,
  })
  .input(v.object({ 'directoryObject-id': v.string(), groupIds: v.optional(v.array(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDirectoryDeletedItemsDirectoryObjectIdMicrosoftGraphCheckMemberObjects = os
  .route({
    method: 'POST',
    path: '/directory/deletedItems/{directoryObject-id}/microsoft.graph.checkMemberObjects',
    tags: ['directory.Actions'],
    summary: 'Invoke action checkMemberObjects',
    successStatus: 201,
  })
  .input(v.object({ 'directoryObject-id': v.string(), ids: v.optional(v.array(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDirectoryDeletedItemsDirectoryObjectIdMicrosoftGraphGetMemberGroups = os
  .route({
    method: 'POST',
    path: '/directory/deletedItems/{directoryObject-id}/microsoft.graph.getMemberGroups',
    tags: ['directory.Actions'],
    summary: 'Invoke action getMemberGroups',
    description:
      'Return all the group IDs for the groups that the specified user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive.',
    successStatus: 201,
  })
  .input(
    v.object({
      'directoryObject-id': v.string(),
      securityEnabledOnly: v.optional(v.optional(v.nullable(v.boolean()), false)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDirectoryDeletedItemsDirectoryObjectIdMicrosoftGraphGetMemberObjects = os
  .route({
    method: 'POST',
    path: '/directory/deletedItems/{directoryObject-id}/microsoft.graph.getMemberObjects',
    tags: ['directory.Actions'],
    summary: 'Invoke action getMemberObjects',
    description:
      'Return all IDs for the groups, administrative units, and directory roles that a user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive. **Note:** Only users and role-enabled groups can be members of directory roles.',
    successStatus: 201,
  })
  .input(
    v.object({
      'directoryObject-id': v.string(),
      securityEnabledOnly: v.optional(v.optional(v.nullable(v.boolean()), false)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryDeletedItemsDirectoryObjectIdMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/directory/deletedItems/{directoryObject-id}/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.group',
  })
  .input(
    v.object({
      'directoryObject-id': v.string(),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const postDirectoryDeletedItemsDirectoryObjectIdMicrosoftGraphRestore = os
  .route({
    method: 'POST',
    path: '/directory/deletedItems/{directoryObject-id}/microsoft.graph.restore',
    tags: ['directory.Actions'],
    summary: 'Invoke action restore',
    description:
      'Restore a recently deleted application, group, servicePrincipal, administrative unit, or user object from deleted items. If an item was accidentally deleted, you can fully restore the item. This is not applicable to security groups, which are deleted permanently. A recently deleted item will remain available for up to 30 days. After 30 days, the item is permanently deleted.',
    successStatus: 201,
  })
  .input(v.object({ 'directoryObject-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryDeletedItemsDirectoryObjectIdMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/directory/deletedItems/{directoryObject-id}/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.user',
  })
  .input(
    v.object({
      'directoryObject-id': v.string(),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getDirectoryFederationConfigurations = os
  .route({
    method: 'GET',
    path: '/directory/federationConfigurations',
    tags: ['directory.identityProviderBase'],
    summary: 'Get federationConfigurations from directory',
    description:
      'Configure domain federation with organizations whose identity provider (IdP) supports either the SAML or WS-Fed protocol.',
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
          v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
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
          v.array(v.picklist(['id', 'displayName'])),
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

export const postDirectoryFederationConfigurations = os
  .route({
    method: 'POST',
    path: '/directory/federationConfigurations',
    tags: ['directory.identityProviderBase'],
    summary: 'Create new navigation property to federationConfigurations for directory',
    successStatus: 201,
  })
  .input(MicrosoftGraphIdentityProviderBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryFederationConfigurationsCount = os
  .route({
    method: 'GET',
    path: '/directory/federationConfigurations/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryFederationConfigurationsMicrosoftGraphAvailableProviderTypes = os
  .route({
    method: 'GET',
    path: '/directory/federationConfigurations/microsoft.graph.availableProviderTypes()',
    tags: ['directory.Functions'],
    summary: 'Invoke function availableProviderTypes',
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDirectoryFederationConfigurationsIdentityProviderBaseId = os
  .route({
    method: 'GET',
    path: '/directory/federationConfigurations/{identityProviderBase-id}',
    tags: ['directory.identityProviderBase'],
    summary: 'Get federationConfigurations from directory',
    description:
      'Configure domain federation with organizations whose identity provider (IdP) supports either the SAML or WS-Fed protocol.',
  })
  .input(
    v.object({
      'identityProviderBase-id': v.string(),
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
          v.array(v.picklist(['id', 'displayName'])),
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

export const deleteDirectoryFederationConfigurationsIdentityProviderBaseId = os
  .route({
    method: 'DELETE',
    path: '/directory/federationConfigurations/{identityProviderBase-id}',
    tags: ['directory.identityProviderBase'],
    summary: 'Delete navigation property federationConfigurations for directory',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'identityProviderBase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDirectoryFederationConfigurationsIdentityProviderBaseId = os
  .route({
    method: 'PATCH',
    path: '/directory/federationConfigurations/{identityProviderBase-id}',
    tags: ['directory.identityProviderBase'],
    summary: 'Update the navigation property federationConfigurations in directory',
  })
  .input(v.object({ 'identityProviderBase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
