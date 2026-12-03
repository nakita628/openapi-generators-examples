import { os } from '@orpc/server'
import * as z from 'zod'
import { FileTreeSchema, PaginationSchema } from '../components'

export const getV6Deployments = os
  .route({
    method: 'GET',
    path: '/v6/deployments',
    tags: ['deployments'],
    summary: 'List deployments',
    description:
      "List deployments under the account corresponding to the API token. If a deployment hasn't finished uploading (is incomplete), the `url` property will have a value of `null`.",
  })
  .input(
    z.object({
      app: z
        .string()
        .meta({ description: 'Name of the deployment.', examples: ['docs'] })
        .exactOptional(),
      from: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description:
            'Gets the deployment created after this Date timestamp. (default: current time)',
          examples: [1612948664566],
          deprecated: true,
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Maximum number of deployments to list from a request.',
          examples: [10],
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description: 'Filter deployments from the given `projectId`.',
          examples: ['QmXGTs7mvAMMC7WW5ebrM33qKG32QK3h4vmQMjmY'],
        })
        .exactOptional(),
      target: z
        .enum(['production', 'preview'])
        .meta({
          description: 'Filter deployments based on the environment.',
          examples: ['production'],
        })
        .exactOptional(),
      to: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description:
            'Gets the deployment created before this Date timestamp. (default: current time)',
          examples: [1612948664566],
          deprecated: true,
        })
        .exactOptional(),
      users: z
        .string()
        .meta({
          description: 'Filter out deployments based on users who have created the deployment.',
          examples: ['kr1PsOIzqEL5Xg6M4VZcZosf,K4amb7K9dAt5R2vBJWF32bmY'],
        })
        .exactOptional(),
      since: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Get Deployments created after this JavaScript timestamp.',
          examples: [1540095775941],
        })
        .exactOptional(),
      until: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Get Deployments created before this JavaScript timestamp.',
          examples: [1540095775951],
        })
        .exactOptional(),
      state: z
        .string()
        .meta({
          description:
            'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
          examples: ['BUILDING,READY'],
        })
        .exactOptional(),
      rollbackCandidate: z
        .stringbool()
        .meta({ description: 'Filter deployments based on their rollback candidacy' })
        .exactOptional(),
      teamId: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      deployments: z.array(
        z.object({
          aliasAssigned: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
          aliasError: z
            .object({ code: z.string(), message: z.string() })
            .nullable()
            .meta({ description: 'An error object in case aliasing of the deployment failed.' })
            .exactOptional(),
          buildingAt: z
            .number()
            .meta({
              description: 'Timestamp of when the deployment started building at.',
              examples: [1609492210000],
            })
            .exactOptional(),
          checksConclusion: z
            .enum(['succeeded', 'failed', 'skipped', 'canceled'])
            .meta({ description: 'Conclusion for checks' })
            .exactOptional(),
          checksState: z
            .enum(['registered', 'running', 'completed'])
            .meta({ description: 'State of all registered checks' })
            .exactOptional(),
          created: z
            .number()
            .meta({
              description: 'Timestamp of when the deployment got created.',
              examples: [1609492210000],
            }),
          createdAt: z
            .number()
            .meta({
              description: 'Timestamp of when the deployment got created.',
              examples: [1609492210000],
            })
            .exactOptional(),
          creator: z
            .object({
              email: z
                .string()
                .meta({
                  description: 'The email address of the user.',
                  examples: ['example@example.com'],
                })
                .exactOptional(),
              githubLogin: z
                .string()
                .meta({ description: 'The GitHub login of the user.', examples: ['johndoe'] })
                .exactOptional(),
              gitlabLogin: z
                .string()
                .meta({ description: 'The GitLab login of the user.', examples: ['johndoe'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({
                  description: 'The unique identifier of the user.',
                  examples: ['eLrCnEgbKhsHyfbiNR7E8496'],
                }),
              username: z
                .string()
                .meta({ description: 'The username of the user.', examples: ['johndoe'] })
                .exactOptional(),
            })
            .meta({ description: 'Metadata information of the user who created the deployment.' }),
          inspectorUrl: z
            .string()
            .nullable()
            .meta({
              description: 'Vercel URL to inspect the deployment.',
              examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
            }),
          isRollbackCandidate: z
            .boolean()
            .nullable()
            .meta({ description: 'Deployment can be used for instant rollback' })
            .exactOptional(),
          meta: z
            .record(
              z.string(),
              z
                .string()
                .meta({
                  description: "An object containing the deployment's metadata",
                  examples: [{ foo: 'bar' }],
                }),
            )
            .meta({
              description: "An object containing the deployment's metadata",
              examples: [{ foo: 'bar' }],
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the deployment.', examples: ['docs'] }),
          ready: z
            .number()
            .meta({
              description: 'Timestamp of when the deployment got ready.',
              examples: [1609492210000],
            })
            .exactOptional(),
          source: z
            .enum(['cli', 'git', 'import', 'import/repo', 'clone/repo'])
            .meta({ description: 'The source of the deployment.', examples: ['cli'] })
            .exactOptional(),
          state: z
            .enum(['BUILDING', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY', 'CANCELED'])
            .meta({ description: 'In which state is the deployment.', examples: ['READY'] })
            .exactOptional(),
          target: z
            .enum(['production', 'staging'])
            .nullable()
            .meta({
              description: 'On which environment has the deployment been deployed to.',
              examples: ['production'],
            })
            .exactOptional(),
          type: z
            .literal('LAMBDAS')
            .meta({ description: 'The type of the deployment.', examples: ['LAMBDAS'] }),
          uid: z
            .string()
            .meta({
              description: 'The unique identifier of the deployment.',
              examples: ['dpl_2euZBFqxYdDMDG1jTrHFnNZ2eUVa'],
            }),
          url: z
            .string()
            .meta({
              description: 'The URL of the deployment.',
              examples: ['docs-9jaeg38me.vercel.app'],
            }),
        }),
      ),
      pagination: PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV6DeploymentsIdFiles = os
  .route({
    method: 'GET',
    path: '/v6/deployments/{id}/files',
    tags: ['deployments'],
    summary: 'List Deployment Files',
    description:
      'Allows to retrieve the file structure of a deployment by supplying the deployment unique identifier.',
    successDescription: 'Retrieved the file tree successfully',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'The unique deployment identifier' }),
      teamId: z.string().exactOptional(),
    }),
  )
  .output(z.array(FileTreeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV6DeploymentsIdFilesFileId = os
  .route({
    method: 'GET',
    path: '/v6/deployments/{id}/files/{fileId}',
    tags: ['deployments'],
    summary: 'Get Deployment File Contents',
    description:
      'Allows to retrieve the content of a file by supplying the file identifier and the deployment unique identifier. The response body will contain the raw content of the file.',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'The unique deployment identifier' }),
      fileId: z.string().meta({ description: 'The unique file identifier' }),
      teamId: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV6DomainsDomain = os
  .route({
    method: 'DELETE',
    path: '/v6/domains/{domain}',
    tags: ['domains'],
    summary: 'Remove a domain by name',
    description:
      'Delete a previously registered domain name from Vercel. Deleting a domain will automatically remove any associated aliases.',
    successDescription: 'Successful response removing a domain.',
  })
  .input(
    z.object({
      domain: z
        .string()
        .meta({ description: 'The name of the domain.', examples: ['example.com'] }),
      teamId: z.string().exactOptional(),
    }),
  )
  .output(z.object({ uid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV6DomainsDomainConfig = os
  .route({
    method: 'GET',
    path: '/v6/domains/{domain}/config',
    tags: ['domains'],
    summary: "Get a Domain's configuration",
    description: "Get a Domain's configuration.",
  })
  .input(
    z.object({
      domain: z
        .string()
        .meta({ description: 'The name of the domain.', examples: ['example.com'] }),
      teamId: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      acceptedChallenges: z
        .array(
          z
            .enum(['dns-01', 'http-01'])
            .meta({ description: 'Which challenge types the domain can use for issuing certs.' }),
        )
        .meta({ description: 'Which challenge types the domain can use for issuing certs.' })
        .exactOptional(),
      configuredBy: z
        .enum(['CNAME', 'A', 'http'])
        .nullable()
        .meta({
          description:
            "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `null`: Domain is not resolving to Vercel.",
        })
        .exactOptional(),
      misconfigured: z
        .boolean()
        .meta({
          description:
            'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
