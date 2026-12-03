import { os } from '@orpc/server'
import * as v from 'valibot'

export const postHostFactoriesHosts = os
  .route({
    method: 'POST',
    path: '/host_factories/hosts',
    tags: ['host factory'],
    summary: 'Creates a Host using the Host Factory.',
    description:
      'Creates a Host using the Host Factory and returns a JSON description of it.\n\nRequires a host factory token, which can be created using the create tokens API.\nIn practice, this token is usually provided automatically as part of Conjur integration with your\nhost provisioning infrastructure.\n\nNote: If the token was created with a CIDR restriction, you must make this API request from a whitelisted address.\n',
    successStatus: 201,
    successDescription: 'The response body contains the newly-created host',
  })
  .output(
    v.pipe(
      v.object({
        annotations: v.array(v.string()),
        api_key: v.string(),
        created_at: v.string(),
        id: v.string(),
        owner: v.string(),
        permissions: v.array(v.string()),
      }),
      v.description('Contains information about a created host'),
      v.metadata({
        examples: [
          {
            annotations: [],
            api_key: 'rq5bk73nwjnm52zdj87993ezmvx3m75k3whwxszekvmnwdqek0r',
            created_at: '2017-08-07T22:30:00.145+00:00',
            id: 'myorg:host:brand-new-host',
            owner: 'myorg:host_factory:hf-db',
            permissions: [],
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
