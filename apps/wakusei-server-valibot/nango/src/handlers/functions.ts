import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  FunctionCompileRequestSchema,
  FunctionCompileResponseSchema,
  FunctionDeploymentRequestSchema,
  FunctionDeploymentResponseSchema,
  FunctionDeploymentResultResponseSchema,
  FunctionDryrunCreateResponseSchema,
  FunctionDryrunRequestSchema,
  FunctionDryrunResponseSchema,
} from '../components'

export const postFunctionsCompile = os
  .route({
    method: 'POST',
    path: '/functions/compile',
    summary: 'Compile a function',
    description: 'Compiles TypeScript function source code and returns the bundled JavaScript.',
    successDescription: 'Successfully compiled the function.',
  })
  .input(FunctionCompileRequestSchema)
  .output(FunctionCompileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFunctionsDryruns = os
  .route({
    method: 'POST',
    path: '/functions/dryruns',
    summary: 'Dry run a function',
    description:
      'Starts an asynchronous dry run for TypeScript function source code against a connection without deploying it.',
    successStatus: 202,
    successDescription: 'Successfully started the dry run.',
  })
  .input(FunctionDryrunRequestSchema)
  .output(FunctionDryrunCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFunctionsDryrunsId = os
  .route({
    method: 'GET',
    path: '/functions/dryruns/{id}',
    summary: 'Get dry run results',
    description: 'Returns the status and result of an asynchronous function dry run.',
    successDescription: 'Successfully retrieved the dry run.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FunctionDryrunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFunctionsDeployments = os
  .route({
    method: 'POST',
    path: '/functions/deployments',
    summary: 'Create a function deployment',
    description:
      'Deploys a function to an existing integration. Use `type: function` to deploy submitted TypeScript\nsource code, or `type: template` to deploy a template from the provider catalog. Requires an API key with the\n`environment:deploy` scope.\n',
    successStatus: 202,
    successDescription:
      'Deployment record. `status` may be any of `waiting`, `running`, `success`, or `failed`. If it is not\n`success`, poll `GET /functions/deployments/{id}` for the final status and details.\n',
  })
  .input(FunctionDeploymentRequestSchema)
  .output(FunctionDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFunctionsDeploymentsId = os
  .route({
    method: 'GET',
    path: '/functions/deployments/{id}',
    summary: 'Get a function deployment',
    description: 'Returns the status and result of an asynchronous function deployment.',
    successDescription: 'Successfully retrieved the deployment.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FunctionDeploymentResultResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
