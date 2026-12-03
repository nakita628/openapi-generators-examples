import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
      data: v.object({ techniques: TechniquesSchema }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
      data: v.object({ techniques: v.object({ technique: EditorTechniqueSchema }) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
      data: v.object({ techniqueCategories: CategoriesTreeSchema }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
      data: v.object({ techniques: TechniquesSchema }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
      data: v.object({ techniques: TechniquesVersionsSchema }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      techniqueId: v.pipe(
        v.string(),
        v.description('Technique ID'),
        v.metadata({ examples: ['userManagement'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
      data: v.object({
        techniques: v.array(v.object({ JREditorTechnique: EditorTechniqueSchema })),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      techniqueId: v.pipe(
        v.string(),
        v.description('Technique ID'),
        v.metadata({ examples: ['userManagement'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('listTechniquesDirectives'), v.description('The id of the action')),
      data: v.object({ directives: v.array(DirectiveSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      techniqueId: v.pipe(
        v.string(),
        v.description('Technique ID'),
        v.metadata({ examples: ['userManagement'] }),
      ),
      techniqueVersion: v.pipe(
        v.string(),
        v.description('Technique version'),
        v.metadata({ examples: ['6.0'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
      data: v.object({
        techniques: v.array(v.object({ JREditorTechnique: EditorTechniqueSchema })),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      techniqueId: v.pipe(
        v.string(),
        v.description('Technique ID'),
        v.metadata({ examples: ['userManagement'] }),
      ),
      techniqueVersion: v.pipe(
        v.string(),
        v.description('Technique version'),
        v.metadata({ examples: ['6.0'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
      data: v.object({ techniques: v.object({ technique: EditorTechniqueSchema }) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      techniqueId: v.pipe(
        v.string(),
        v.description('Technique ID'),
        v.metadata({ examples: ['userManagement'] }),
      ),
      techniqueVersion: v.pipe(
        v.string(),
        v.description('Technique version'),
        v.metadata({ examples: ['6.0'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
      data: v.pipe(
        v.looseObject({
          techniques: v.optional(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('Deleted technique ID'),
                v.metadata({ examples: ['foo'] }),
              ),
              version: v.pipe(
                v.string(),
                v.description('Deleted technique version'),
                v.metadata({ examples: [1] }),
              ),
            }),
          ),
        }),
        v.check((input) => ['resources'].every((key) => key in input)),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      techniqueId: v.pipe(
        v.string(),
        v.description('Technique ID'),
        v.metadata({ examples: ['userManagement'] }),
      ),
      techniqueVersion: v.pipe(
        v.string(),
        v.description('Technique version'),
        v.metadata({ examples: ['6.0'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('listTechniqueDirectives'), v.description('The id of the action')),
      data: v.object({ directives: v.array(DirectiveSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      techniqueId: v.pipe(
        v.string(),
        v.description('Technique ID'),
        v.metadata({ examples: ['userManagement'] }),
      ),
      techniqueVersion: v.pipe(
        v.string(),
        v.description('Technique version'),
        v.metadata({ examples: ['6.0'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
      data: v.object({ resources: TechniquesResourcesSchema }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      techniqueId: v.pipe(
        v.string(),
        v.description('Technique ID'),
        v.metadata({ examples: ['userManagement'] }),
      ),
      techniqueVersion: v.pipe(
        v.string(),
        v.description('Technique version'),
        v.metadata({ examples: ['6.0'] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
      data: v.object({ techniques: TechniquesRevisionsSchema }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
