import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: TechniquesSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: type({ technique: EditorTechniqueSchema }) }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniqueCategories: CategoriesTreeSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: TechniquesSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: TechniquesVersionsSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ techniqueId: type('string').describe('Technique ID') }))
  .output(
    type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: type(type({ JREditorTechnique: EditorTechniqueSchema })).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ techniqueId: type('string').describe('Technique ID') }))
  .output(
    type({
      action: type("'listTechniquesDirectives'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      techniqueId: type('string').describe('Technique ID'),
      techniqueVersion: type('string').describe('Technique version'),
    }),
  )
  .output(
    type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: type(type({ JREditorTechnique: EditorTechniqueSchema })).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      techniqueId: type('string').describe('Technique ID'),
      techniqueVersion: type('string').describe('Technique version'),
    }),
  )
  .output(
    type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: type({ technique: EditorTechniqueSchema }) }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      techniqueId: type('string').describe('Technique ID'),
      techniqueVersion: type('string').describe('Technique version'),
    }),
  )
  .output(
    type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({
        'techniques?': type({
          id: type('string').describe('Deleted technique ID'),
          version: type('string').describe('Deleted technique version'),
        }),
        resources: 'unknown',
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      techniqueId: type('string').describe('Technique ID'),
      techniqueVersion: type('string').describe('Technique version'),
    }),
  )
  .output(
    type({
      action: type("'listTechniqueDirectives'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      techniqueId: type('string').describe('Technique ID'),
      techniqueVersion: type('string').describe('Technique version'),
    }),
  )
  .output(
    type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ resources: TechniquesResourcesSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      techniqueId: type('string').describe('Technique ID'),
      techniqueVersion: type('string').describe('Technique version'),
    }),
  )
  .output(
    type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: TechniquesRevisionsSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
