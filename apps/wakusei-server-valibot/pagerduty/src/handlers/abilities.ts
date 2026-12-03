import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAbilities = os
  .route({
    method: 'GET',
    path: '/abilities',
    tags: ['Abilities'],
    summary: 'List abilities',
    description:
      'List all of your account\'s abilities, by name.\n\n"Abilities" describes your account\'s capabilities by feature name. For example `"teams"`.\n\nAn ability may be available to your account based on things like your pricing plan or account state.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#abilities)\n\nScoped OAuth requires: `abilities.read`\n',
    successDescription: 'An array of ability names.',
  })
  .output(
    v.object({
      abilities: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('A single ability, as a name.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        v.description('The set of abilities your account has.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAbilitiesId = os
  .route({
    method: 'GET',
    path: '/abilities/{id}',
    tags: ['Abilities'],
    summary: 'Test an ability',
    description:
      'Test whether your account has a given ability.\n\n"Abilities" describes your account\'s capabilities by feature name. For example `"teams"`.\n\nAn ability may be available to your account based on things like your pricing plan or account state.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#abilities)\n\nScoped OAuth requires: `abilities.read`\n',
    successStatus: 204,
    successDescription: 'The account has the requested ability.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
