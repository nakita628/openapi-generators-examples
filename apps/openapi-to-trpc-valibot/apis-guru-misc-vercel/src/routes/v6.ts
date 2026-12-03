import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileTreeSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const v6Router = t.router({
  getV6Deployments: t.procedure
    .input(
      v.partial(
        v.object({
          app: v.pipe(
            v.string(),
            v.description('Name of the deployment.'),
            v.metadata({ examples: ['docs'] }),
          ),
          from: v.pipe(
            v.number(),
            v.description(
              'Gets the deployment created after this Date timestamp. (default: current time)',
            ),
            v.metadata({ examples: [1612948664566], deprecated: true }),
          ),
          limit: v.pipe(
            v.number(),
            v.description('Maximum number of deployments to list from a request.'),
            v.metadata({ examples: [10] }),
          ),
          projectId: v.pipe(
            v.string(),
            v.description('Filter deployments from the given `projectId`.'),
            v.metadata({ examples: ['QmXGTs7mvAMMC7WW5ebrM33qKG32QK3h4vmQMjmY'] }),
          ),
          target: v.pipe(
            v.picklist(['production', 'preview']),
            v.description('Filter deployments based on the environment.'),
            v.metadata({ examples: ['production'] }),
          ),
          to: v.pipe(
            v.number(),
            v.description(
              'Gets the deployment created before this Date timestamp. (default: current time)',
            ),
            v.metadata({ examples: [1612948664566], deprecated: true }),
          ),
          users: v.pipe(
            v.string(),
            v.description('Filter out deployments based on users who have created the deployment.'),
            v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf,K4amb7K9dAt5R2vBJWF32bmY'] }),
          ),
          since: v.pipe(
            v.number(),
            v.description('Get Deployments created after this JavaScript timestamp.'),
            v.metadata({ examples: [1540095775941] }),
          ),
          until: v.pipe(
            v.number(),
            v.description('Get Deployments created before this JavaScript timestamp.'),
            v.metadata({ examples: [1540095775951] }),
          ),
          state: v.pipe(
            v.string(),
            v.description(
              'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
            ),
            v.metadata({ examples: ['BUILDING,READY'] }),
          ),
          rollbackCandidate: v.pipe(
            v.boolean(),
            v.description('Filter deployments based on their rollback candidacy'),
          ),
          teamId: v.string(),
        }),
      ),
    )
    .output(
      v.object({
        deployments: v.array(
          v.object({
            aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
            aliasError: v.optional(
              v.pipe(
                v.nullable(v.object({ code: v.string(), message: v.string() })),
                v.description('An error object in case aliasing of the deployment failed.'),
              ),
            ),
            buildingAt: v.optional(
              v.pipe(
                v.number(),
                v.description('Timestamp of when the deployment started building at.'),
                v.metadata({ examples: [1609492210000] }),
              ),
            ),
            checksConclusion: v.optional(
              v.pipe(
                v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
                v.description('Conclusion for checks'),
              ),
            ),
            checksState: v.optional(
              v.pipe(
                v.picklist(['registered', 'running', 'completed']),
                v.description('State of all registered checks'),
              ),
            ),
            created: v.pipe(
              v.number(),
              v.description('Timestamp of when the deployment got created.'),
              v.metadata({ examples: [1609492210000] }),
            ),
            createdAt: v.optional(
              v.pipe(
                v.number(),
                v.description('Timestamp of when the deployment got created.'),
                v.metadata({ examples: [1609492210000] }),
              ),
            ),
            creator: v.pipe(
              v.object({
                email: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The email address of the user.'),
                    v.metadata({ examples: ['example@example.com'] }),
                  ),
                ),
                githubLogin: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The GitHub login of the user.'),
                    v.metadata({ examples: ['johndoe'] }),
                  ),
                ),
                gitlabLogin: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The GitLab login of the user.'),
                    v.metadata({ examples: ['johndoe'] }),
                  ),
                ),
                uid: v.pipe(
                  v.string(),
                  v.description('The unique identifier of the user.'),
                  v.metadata({ examples: ['eLrCnEgbKhsHyfbiNR7E8496'] }),
                ),
                username: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The username of the user.'),
                    v.metadata({ examples: ['johndoe'] }),
                  ),
                ),
              }),
              v.description('Metadata information of the user who created the deployment.'),
            ),
            inspectorUrl: v.pipe(
              v.nullable(v.string()),
              v.description('Vercel URL to inspect the deployment.'),
              v.metadata({
                examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
              }),
            ),
            isRollbackCandidate: v.optional(
              v.pipe(
                v.nullable(v.boolean()),
                v.description('Deployment can be used for instant rollback'),
              ),
            ),
            meta: v.optional(
              v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.string(),
                    v.description("An object containing the deployment's metadata"),
                    v.metadata({ examples: [{ foo: 'bar' }] }),
                  ),
                ),
                v.description("An object containing the deployment's metadata"),
                v.metadata({ examples: [{ foo: 'bar' }] }),
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the deployment.'),
              v.metadata({ examples: ['docs'] }),
            ),
            ready: v.optional(
              v.pipe(
                v.number(),
                v.description('Timestamp of when the deployment got ready.'),
                v.metadata({ examples: [1609492210000] }),
              ),
            ),
            source: v.optional(
              v.pipe(
                v.picklist(['cli', 'git', 'import', 'import/repo', 'clone/repo']),
                v.description('The source of the deployment.'),
                v.metadata({ examples: ['cli'] }),
              ),
            ),
            state: v.optional(
              v.pipe(
                v.picklist(['BUILDING', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY', 'CANCELED']),
                v.description('In which state is the deployment.'),
                v.metadata({ examples: ['READY'] }),
              ),
            ),
            target: v.optional(
              v.pipe(
                v.nullable(v.picklist(['production', 'staging'])),
                v.description('On which environment has the deployment been deployed to.'),
                v.metadata({ examples: ['production'] }),
              ),
            ),
            type: v.pipe(
              v.literal('LAMBDAS'),
              v.description('The type of the deployment.'),
              v.metadata({ examples: ['LAMBDAS'] }),
            ),
            uid: v.pipe(
              v.string(),
              v.description('The unique identifier of the deployment.'),
              v.metadata({ examples: ['dpl_2euZBFqxYdDMDG1jTrHFnNZ2eUVa'] }),
            ),
            url: v.pipe(
              v.string(),
              v.description('The URL of the deployment.'),
              v.metadata({ examples: ['docs-9jaeg38me.vercel.app'] }),
            ),
          }),
        ),
        pagination: PaginationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV6DeploymentsIdFiles: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The unique deployment identifier')),
        teamId: v.optional(v.string()),
      }),
    )
    .output(v.array(FileTreeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV6DeploymentsIdFilesFileId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The unique deployment identifier')),
        fileId: v.pipe(v.string(), v.description('The unique file identifier')),
        teamId: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV6DomainsDomain: t.procedure
    .input(
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The name of the domain.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(v.object({ uid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV6DomainsDomainConfig: t.procedure
    .input(
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The name of the domain.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        teamId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        acceptedChallenges: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist(['dns-01', 'http-01']),
                v.description('Which challenge types the domain can use for issuing certs.'),
              ),
            ),
            v.description('Which challenge types the domain can use for issuing certs.'),
          ),
        ),
        configuredBy: v.optional(
          v.pipe(
            v.nullable(v.picklist(['CNAME', 'A', 'http'])),
            v.description(
              "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `null`: Domain is not resolving to Vercel.",
            ),
          ),
        ),
        misconfigured: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
