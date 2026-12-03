import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeploymentListSchema,
  DeploymentSchema,
  ExecutionListSchema,
  ExecutionSchema,
  FunctionListSchema,
  FunctionSchema,
  RuntimeListSchema,
  SpecificationListSchema,
  VariableListSchema,
  VariableSchema,
} from '../components'

const t = initTRPC.create()

export const functionsRouter = t.router({
  getFunctions: t.procedure
    .input(
      z.object({
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(FunctionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctions: t.procedure
    .input(
      z.object({
        functionId: z
          .string()
          .meta({
            description:
              "Function ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Function name. Max length: 128 chars.' }),
        runtime: z
          .enum([
            'node-14.5',
            'node-16.0',
            'node-18.0',
            'node-19.0',
            'node-20.0',
            'node-21.0',
            'node-22',
            'php-8.0',
            'php-8.1',
            'php-8.2',
            'php-8.3',
            'ruby-3.0',
            'ruby-3.1',
            'ruby-3.2',
            'ruby-3.3',
            'python-3.8',
            'python-3.9',
            'python-3.10',
            'python-3.11',
            'python-3.12',
            'python-ml-3.11',
            'python-ml-3.12',
            'deno-1.21',
            'deno-1.24',
            'deno-1.35',
            'deno-1.40',
            'deno-1.46',
            'deno-2.0',
            'dart-2.15',
            'dart-2.16',
            'dart-2.17',
            'dart-2.18',
            'dart-2.19',
            'dart-3.0',
            'dart-3.1',
            'dart-3.3',
            'dart-3.5',
            'dart-3.8',
            'dotnet-6.0',
            'dotnet-7.0',
            'dotnet-8.0',
            'java-8.0',
            'java-11.0',
            'java-17.0',
            'java-18.0',
            'java-21.0',
            'java-22',
            'swift-5.5',
            'swift-5.8',
            'swift-5.9',
            'swift-5.10',
            'kotlin-1.6',
            'kotlin-1.8',
            'kotlin-1.9',
            'kotlin-2.0',
            'cpp-17',
            'cpp-20',
            'bun-1.0',
            'bun-1.1',
            'go-1.23',
            'static-1',
            'flutter-3.24',
            'flutter-3.27',
            'flutter-3.29',
            'flutter-3.32',
          ])
          .meta({ description: 'Execution runtime.' }),
        execute: z
          .array(z.string())
          .meta({
            description:
              'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
          })
          .exactOptional(),
        events: z
          .array(z.string())
          .meta({ description: 'Events list. Maximum of 100 events are allowed.' })
          .exactOptional(),
        schedule: z.string().meta({ description: 'Schedule CRON syntax.' }).exactOptional(),
        timeout: z
          .int()
          .meta({ description: 'Function maximum execution time in seconds.' })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
          })
          .exactOptional(),
        logging: z
          .boolean()
          .meta({
            description:
              'When disabled, executions will exclude logs and errors, and will be slightly faster.',
          })
          .exactOptional(),
        entrypoint: z
          .string()
          .meta({
            description: 'Entrypoint File. This path is relative to the "providerRootDirectory".',
          })
          .exactOptional(),
        commands: z.string().meta({ description: 'Build Commands.' }).exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'List of scopes allowed for API key auto-generated for every execution. Maximum of 100 scopes are allowed.',
          })
          .exactOptional(),
        installationId: z
          .string()
          .meta({
            description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
          })
          .exactOptional(),
        providerRepositoryId: z
          .string()
          .meta({ description: 'Repository ID of the repo linked to the function.' })
          .exactOptional(),
        providerBranch: z
          .string()
          .meta({ description: 'Production branch for the repo linked to the function.' })
          .exactOptional(),
        providerSilentMode: z
          .boolean()
          .meta({
            description:
              'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
          })
          .exactOptional(),
        providerRootDirectory: z
          .string()
          .meta({ description: 'Path to function code in the linked repo.' })
          .exactOptional(),
        specification: z
          .string()
          .meta({ description: 'Runtime specification for the function and builds.' })
          .exactOptional(),
      }),
    )
    .output(FunctionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsRuntimes: t.procedure.output(RuntimeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFunctionsSpecifications: t.procedure.output(SpecificationListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFunctionsFunctionId: t.procedure
    .input(z.object({ functionId: z.string() }))
    .output(FunctionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFunctionsFunctionId: t.procedure
    .input(
      z.object({
        functionId: z.string(),
        name: z.string().meta({ description: 'Function name. Max length: 128 chars.' }),
        runtime: z
          .enum([
            'node-14.5',
            'node-16.0',
            'node-18.0',
            'node-19.0',
            'node-20.0',
            'node-21.0',
            'node-22',
            'php-8.0',
            'php-8.1',
            'php-8.2',
            'php-8.3',
            'ruby-3.0',
            'ruby-3.1',
            'ruby-3.2',
            'ruby-3.3',
            'python-3.8',
            'python-3.9',
            'python-3.10',
            'python-3.11',
            'python-3.12',
            'python-ml-3.11',
            'python-ml-3.12',
            'deno-1.21',
            'deno-1.24',
            'deno-1.35',
            'deno-1.40',
            'deno-1.46',
            'deno-2.0',
            'dart-2.15',
            'dart-2.16',
            'dart-2.17',
            'dart-2.18',
            'dart-2.19',
            'dart-3.0',
            'dart-3.1',
            'dart-3.3',
            'dart-3.5',
            'dart-3.8',
            'dotnet-6.0',
            'dotnet-7.0',
            'dotnet-8.0',
            'java-8.0',
            'java-11.0',
            'java-17.0',
            'java-18.0',
            'java-21.0',
            'java-22',
            'swift-5.5',
            'swift-5.8',
            'swift-5.9',
            'swift-5.10',
            'kotlin-1.6',
            'kotlin-1.8',
            'kotlin-1.9',
            'kotlin-2.0',
            'cpp-17',
            'cpp-20',
            'bun-1.0',
            'bun-1.1',
            'go-1.23',
            'static-1',
            'flutter-3.24',
            'flutter-3.27',
            'flutter-3.29',
            'flutter-3.32',
          ])
          .meta({ description: 'Execution runtime.' })
          .exactOptional(),
        execute: z
          .array(z.string())
          .meta({
            description:
              'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
          })
          .exactOptional(),
        events: z
          .array(z.string())
          .meta({ description: 'Events list. Maximum of 100 events are allowed.' })
          .exactOptional(),
        schedule: z.string().meta({ description: 'Schedule CRON syntax.' }).exactOptional(),
        timeout: z
          .int()
          .meta({ description: 'Maximum execution time in seconds.' })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
          })
          .exactOptional(),
        logging: z
          .boolean()
          .meta({
            description:
              'When disabled, executions will exclude logs and errors, and will be slightly faster.',
          })
          .exactOptional(),
        entrypoint: z
          .string()
          .meta({
            description: 'Entrypoint File. This path is relative to the "providerRootDirectory".',
          })
          .exactOptional(),
        commands: z.string().meta({ description: 'Build Commands.' }).exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'List of scopes allowed for API Key auto-generated for every execution. Maximum of 100 scopes are allowed.',
          })
          .exactOptional(),
        installationId: z
          .string()
          .meta({
            description: 'Appwrite Installation ID for VCS (Version Controle System) deployment.',
          })
          .exactOptional(),
        providerRepositoryId: z
          .string()
          .meta({ description: 'Repository ID of the repo linked to the function' })
          .exactOptional(),
        providerBranch: z
          .string()
          .meta({ description: 'Production branch for the repo linked to the function' })
          .exactOptional(),
        providerSilentMode: z
          .boolean()
          .meta({
            description:
              'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
          })
          .exactOptional(),
        providerRootDirectory: z
          .string()
          .meta({ description: 'Path to function code in the linked repo.' })
          .exactOptional(),
        specification: z
          .string()
          .meta({ description: 'Runtime specification for the function and builds.' })
          .exactOptional(),
      }),
    )
    .output(FunctionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFunctionsFunctionId: t.procedure
    .input(z.object({ functionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFunctionsFunctionIdDeployment: t.procedure
    .input(
      z.object({
        functionId: z.string(),
        deploymentId: z.string().meta({ description: 'Deployment ID.' }),
      }),
    )
    .output(FunctionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsFunctionIdDeployments: t.procedure
    .input(
      z.object({
        functionId: z.string(),
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(DeploymentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsFunctionIdDeployments: t.procedure
    .input(z.object({ functionId: z.string() }))
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsFunctionIdDeploymentsDuplicate: t.procedure
    .input(
      z.object({
        functionId: z.string(),
        deploymentId: z.string().meta({ description: 'Deployment ID.' }),
        buildId: z.string().meta({ description: 'Build unique ID.' }).exactOptional(),
      }),
    )
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsFunctionIdDeploymentsTemplate: t.procedure
    .input(
      z.object({
        functionId: z.string(),
        repository: z.string().meta({ description: 'Repository name of the template.' }),
        owner: z.string().meta({ description: 'The name of the owner of the template.' }),
        rootDirectory: z
          .string()
          .meta({ description: 'Path to function code in the template repo.' }),
        version: z
          .string()
          .meta({ description: 'Version (tag) for the repo linked to the function template.' }),
        activate: z
          .boolean()
          .meta({
            description: 'Automatically activate the deployment when it is finished building.',
          })
          .exactOptional(),
      }),
    )
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsFunctionIdDeploymentsVcs: t.procedure
    .input(
      z.object({
        functionId: z.string(),
        type: z
          .enum(['branch', 'commit'])
          .meta({ description: 'Type of reference passed. Allowed values are: branch, commit' }),
        reference: z
          .string()
          .meta({
            description:
              'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
          }),
        activate: z
          .boolean()
          .meta({
            description: 'Automatically activate the deployment when it is finished building.',
          })
          .exactOptional(),
      }),
    )
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsFunctionIdDeploymentsDeploymentId: t.procedure
    .input(z.object({ functionId: z.string(), deploymentId: z.string() }))
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFunctionsFunctionIdDeploymentsDeploymentId: t.procedure
    .input(z.object({ functionId: z.string(), deploymentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsFunctionIdDeploymentsDeploymentIdDownload: t.procedure
    .input(
      z.object({
        functionId: z.string(),
        deploymentId: z.string(),
        type: z.enum(['source', 'output']).default('source').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFunctionsFunctionIdDeploymentsDeploymentIdStatus: t.procedure
    .input(z.object({ functionId: z.string(), deploymentId: z.string() }))
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsFunctionIdExecutions: t.procedure
    .input(
      z.object({
        functionId: z.string(),
        queries: z.array(z.string()).default([]).exactOptional(),
      }),
    )
    .output(ExecutionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsFunctionIdExecutions: t.procedure
    .input(
      z.object({
        functionId: z.string(),
        body: z
          .string()
          .meta({ description: 'HTTP body of execution. Default value is empty string.' })
          .exactOptional(),
        async: z
          .boolean()
          .meta({ description: 'Execute code in the background. Default value is false.' })
          .exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'HTTP path of execution. Path can include query params. Default value is /',
          })
          .exactOptional(),
        method: z
          .enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'])
          .meta({ description: 'HTTP method of execution. Default value is GET.' })
          .exactOptional(),
        headers: z
          .string()
          .meta({ description: 'HTTP headers of execution. Defaults to empty.' })
          .exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Scheduled execution time in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future with precision in minutes.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsFunctionIdExecutionsExecutionId: t.procedure
    .input(z.object({ functionId: z.string(), executionId: z.string() }))
    .output(ExecutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFunctionsFunctionIdExecutionsExecutionId: t.procedure
    .input(z.object({ functionId: z.string(), executionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsFunctionIdVariables: t.procedure
    .input(z.object({ functionId: z.string() }))
    .output(VariableListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsFunctionIdVariables: t.procedure
    .input(
      z.object({
        functionId: z.string(),
        key: z.string().meta({ description: 'Variable key. Max length: 255 chars.' }),
        value: z.string().meta({ description: 'Variable value. Max length: 8192 chars.' }),
        secret: z
          .boolean()
          .meta({
            description:
              'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
          })
          .exactOptional(),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsFunctionIdVariablesVariableId: t.procedure
    .input(z.object({ functionId: z.string(), variableId: z.string() }))
    .output(VariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFunctionsFunctionIdVariablesVariableId: t.procedure
    .input(
      z.object({
        functionId: z.string(),
        variableId: z.string(),
        key: z.string().meta({ description: 'Variable key. Max length: 255 chars.' }),
        value: z
          .string()
          .meta({ description: 'Variable value. Max length: 8192 chars.' })
          .exactOptional(),
        secret: z
          .boolean()
          .meta({
            description:
              'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
          })
          .exactOptional(),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFunctionsFunctionIdVariablesVariableId: t.procedure
    .input(z.object({ functionId: z.string(), variableId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
