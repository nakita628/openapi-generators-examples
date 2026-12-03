import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ChangeIncidentsSchema,
  IncidentModifiedAtSchema,
  TypeOverChangeIncidentsSchema,
  VideogameOverChangeIncidentsSchema,
} from '../components'

export const getChanges = os
  .route({
    method: 'GET',
    path: '/changes',
    tags: ['Incidents'],
    summary: 'List changes',
    description:
      'Get the latest updates.\n\nThis endpoint only provides the latest change for an object. It does not keep track of previous changes.',
    successDescription: 'A list of changed entities',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
          v.strictObject({
            number: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            size: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(100),
                ),
                '50',
              ),
              v.metadata({ default: 50 }),
            ),
          }),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      type: v.optional(TypeOverChangeIncidentsSchema),
      since: v.optional(IncidentModifiedAtSchema),
      videogame: v.optional(VideogameOverChangeIncidentsSchema),
    }),
  )
  .output(ChangeIncidentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
