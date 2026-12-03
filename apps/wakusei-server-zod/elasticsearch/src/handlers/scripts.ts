import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GlobalScriptsPainlessExecutePainlessContextSchema,
  GlobalScriptsPainlessExecutePainlessContextSetupSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesNameSchema,
  TypesScriptSchema,
  TypesStoredScriptSchema,
} from '../components'

export const getScriptsId = os
  .route({
    method: 'GET',
    path: '/_scripts/{id}',
    tags: ['script'],
    summary: 'Get a script or search template',
    description:
      'Retrieves a stored script or search template.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(
    z.object({
      _id: TypesIdSchema,
      found: z.boolean(),
      script: TypesStoredScriptSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScriptsId = os
  .route({
    method: 'POST',
    path: '/_scripts/{id}',
    tags: ['script'],
    summary: 'Create or update a script or search template',
    description:
      'Creates or updates a stored script or search template.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema,
      context: TypesNameSchema.exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      script: TypesStoredScriptSchema.meta({
        description: 'The script or search template, its parameters, and its language.',
      }),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putScriptsId = os
  .route({
    method: 'PUT',
    path: '/_scripts/{id}',
    tags: ['script'],
    summary: 'Create or update a script or search template',
    description:
      'Creates or updates a stored script or search template.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema,
      context: TypesNameSchema.exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      script: TypesStoredScriptSchema.meta({
        description: 'The script or search template, its parameters, and its language.',
      }),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScriptsId = os
  .route({
    method: 'DELETE',
    path: '/_scripts/{id}',
    tags: ['script'],
    summary: 'Delete a script or search template',
    description:
      'Deletes a stored script or search template.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScriptsIdContext = os
  .route({
    method: 'POST',
    path: '/_scripts/{id}/{context}',
    tags: ['script'],
    summary: 'Create or update a script or search template',
    description:
      'Creates or updates a stored script or search template.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema,
      context: TypesNameSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      script: TypesStoredScriptSchema.meta({
        description: 'The script or search template, its parameters, and its language.',
      }),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putScriptsIdContext = os
  .route({
    method: 'PUT',
    path: '/_scripts/{id}/{context}',
    tags: ['script'],
    summary: 'Create or update a script or search template',
    description:
      'Creates or updates a stored script or search template.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    z.object({
      id: TypesIdSchema,
      context: TypesNameSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      script: TypesStoredScriptSchema.meta({
        description: 'The script or search template, its parameters, and its language.',
      }),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsPainlessExecute = os
  .route({
    method: 'GET',
    path: '/_scripts/painless/_execute',
    tags: ['script'],
    summary: 'Run a script',
    description:
      "Runs a script and returns a result.\nUse this API to build and test scripts, such as when defining a script for a runtime field.\nThis API requires very few dependencies and is especially useful if you don't have permissions to write documents on a cluster.\n\nThe API uses several _contexts_, which control how scripts are run, what variables are available at runtime, and what the return type is.\n\nEach context requires a script, but additional parameters depend on the context you're using for that script.",
  })
  .input(
    z.object({
      context: GlobalScriptsPainlessExecutePainlessContextSchema.default('painless_test')
        .meta({
          description:
            'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
        })
        .exactOptional(),
      context_setup: GlobalScriptsPainlessExecutePainlessContextSetupSchema.meta({
        description:
          'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
      }).exactOptional(),
      script: TypesScriptSchema.meta({
        description: 'The Painless script to run.',
      }).exactOptional(),
    }),
  )
  .output(z.object({ result: z.object({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScriptsPainlessExecute = os
  .route({
    method: 'POST',
    path: '/_scripts/painless/_execute',
    tags: ['script'],
    summary: 'Run a script',
    description:
      "Runs a script and returns a result.\nUse this API to build and test scripts, such as when defining a script for a runtime field.\nThis API requires very few dependencies and is especially useful if you don't have permissions to write documents on a cluster.\n\nThe API uses several _contexts_, which control how scripts are run, what variables are available at runtime, and what the return type is.\n\nEach context requires a script, but additional parameters depend on the context you're using for that script.",
  })
  .input(
    z.object({
      context: GlobalScriptsPainlessExecutePainlessContextSchema.default('painless_test')
        .meta({
          description:
            'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
        })
        .exactOptional(),
      context_setup: GlobalScriptsPainlessExecutePainlessContextSetupSchema.meta({
        description:
          'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
      }).exactOptional(),
      script: TypesScriptSchema.meta({
        description: 'The Painless script to run.',
      }).exactOptional(),
    }),
  )
  .output(z.object({ result: z.object({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
