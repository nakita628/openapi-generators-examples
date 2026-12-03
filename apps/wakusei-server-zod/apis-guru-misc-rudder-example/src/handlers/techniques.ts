import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CategoriesTreeSchema,
  DirectiveSchema,
  EditorTechniqueSchema,
  TechniquesResourcesSchema,
  TechniquesRevisionsSchema,
  TechniquesSchema,
  TechniquesVersionsSchema,
} from '../components'

export const getTechniques = os
  .route({
    method: 'GET',
    path: '/techniques',
    tags: ['Techniques'],
    summary: 'List all techniques',
    description: 'List all technique with their versions',
    successDescription: 'Techniques information',
  })
  .output(
    z.object({
      action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
      data: z.object({ techniques: TechniquesSchema }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTechniques = os
  .route({
    method: 'PUT',
    path: '/techniques',
    tags: ['Techniques'],
    summary: 'Create technique',
    description: 'Create a new technique in Rudder from a technique in the technique editor',
    successDescription: 'Versions information',
  })
  .input(TechniquesSchema)
  .output(
    z.object({
      action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
      data: z.object({ techniques: z.object({ technique: EditorTechniqueSchema }) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTechniquesCategories = os
  .route({
    method: 'GET',
    path: '/techniques/categories',
    tags: ['Techniques'],
    summary: 'List categories',
    description: 'Get all technique categories',
    successDescription: 'Categories information',
  })
  .output(
    z.object({
      action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
      data: z.object({ techniqueCategories: CategoriesTreeSchema }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTechniquesReload = os
  .route({
    method: 'POST',
    path: '/techniques/reload',
    tags: ['Techniques'],
    summary: 'Reload techniques',
    description: 'Reload all techniques metadata from file system',
    successDescription: 'Techniques information',
  })
  .output(
    z.object({
      action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
      data: z.object({ techniques: TechniquesSchema }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTechniquesVersions = os
  .route({
    method: 'GET',
    path: '/techniques/versions',
    tags: ['Techniques'],
    summary: 'List versions',
    description: 'List all techniques version',
    successDescription: 'Versions information',
  })
  .output(
    z.object({
      action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
      data: z.object({ techniques: TechniquesVersionsSchema }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTechniquesTechniqueId = os
  .route({
    method: 'GET',
    path: '/techniques/{techniqueId}',
    tags: ['Techniques'],
    summary: 'Technique metadata by ID',
    description: "Get each Technique's versions with their metadata by ID",
    successDescription: 'Techniques information',
  })
  .input(
    z.object({
      techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
    }),
  )
  .output(
    z.object({
      action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
      data: z.object({
        techniques: z.array(z.object({ JREditorTechnique: EditorTechniqueSchema })),
      }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTechniquesTechniqueIdDirectives = os
  .route({
    method: 'GET',
    path: '/techniques/{techniqueId}/directives',
    tags: ['Techniques'],
    summary: 'List all directives based on a technique',
    description: 'List all directives based on all version of a technique',
    successDescription: 'Techniques information',
  })
  .input(
    z.object({
      techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
    }),
  )
  .output(
    z.object({
      action: z.literal('listTechniquesDirectives').meta({ description: 'The id of the action' }),
      data: z.object({ directives: z.array(DirectiveSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTechniquesTechniqueIdTechniqueVersion = os
  .route({
    method: 'GET',
    path: '/techniques/{techniqueId}/{techniqueVersion}',
    tags: ['Techniques'],
    summary: 'Technique metadata by version and ID',
    description: 'Get Technique metadata',
    successDescription: 'Techniques information',
  })
  .input(
    z.object({
      techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
      techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
    }),
  )
  .output(
    z.object({
      action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
      data: z.object({
        techniques: z.array(z.object({ JREditorTechnique: EditorTechniqueSchema })),
      }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTechniquesTechniqueIdTechniqueVersion = os
  .route({
    method: 'POST',
    path: '/techniques/{techniqueId}/{techniqueVersion}',
    tags: ['Techniques'],
    summary: 'Update technique',
    description: 'Update technique created with technique editor',
    successDescription: 'Versions information',
  })
  .input(
    z.object({
      techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
      techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
    }),
  )
  .output(
    z.object({
      action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
      data: z.object({ techniques: z.object({ technique: EditorTechniqueSchema }) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTechniquesTechniqueIdTechniqueVersion = os
  .route({
    method: 'DELETE',
    path: '/techniques/{techniqueId}/{techniqueVersion}',
    tags: ['Techniques'],
    summary: 'Delete technique',
    description: 'Delete a technique from technique editor',
    successDescription: 'Deletion information',
  })
  .input(
    z.object({
      techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
      techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
    }),
  )
  .output(
    z.object({
      action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
      data: z
        .looseObject({
          techniques: z
            .object({
              id: z.string().meta({ description: 'Deleted technique ID', examples: ['foo'] }),
              version: z.string().meta({ description: 'Deleted technique version', examples: [1] }),
            })
            .exactOptional(),
        })
        .refine((val) => ['resources'].every((key) => key in val)),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTechniquesTechniqueIdTechniqueVersionDirectives = os
  .route({
    method: 'GET',
    path: '/techniques/{techniqueId}/{techniqueVersion}/directives',
    tags: ['Techniques'],
    summary: 'List all directives based on a version of a technique',
    description: 'List all directives based on a version of a technique',
    successDescription: 'Techniques information',
  })
  .input(
    z.object({
      techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
      techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
    }),
  )
  .output(
    z.object({
      action: z.literal('listTechniqueDirectives').meta({ description: 'The id of the action' }),
      data: z.object({ directives: z.array(DirectiveSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTechniquesTechniqueIdTechniqueVersionResources = os
  .route({
    method: 'GET',
    path: '/techniques/{techniqueId}/{techniqueVersion}/resources',
    tags: ['Techniques'],
    summary: "Technique's resources",
    description: 'Get currently deployed resources of a technique',
    successDescription: 'Resources information',
  })
  .input(
    z.object({
      techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
      techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
    }),
  )
  .output(
    z.object({
      action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
      data: z.object({ resources: TechniquesResourcesSchema }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTechniquesTechniqueIdTechniqueVersionRevisions = os
  .route({
    method: 'GET',
    path: '/techniques/{techniqueId}/{techniqueVersion}/revisions',
    tags: ['Techniques'],
    summary: "Technique's revisions",
    description: 'Get revisions for given technique',
    successDescription: 'Versions information',
  })
  .input(
    z.object({
      techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
      techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
    }),
  )
  .output(
    z.object({
      action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
      data: z.object({ techniques: TechniquesRevisionsSchema }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
