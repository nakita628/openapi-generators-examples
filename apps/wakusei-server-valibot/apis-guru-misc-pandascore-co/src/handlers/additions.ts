import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdditionIncidentsSchema,
  IncidentModifiedAtSchema,
  TypeOverAdditionIncidentsSchema,
  VideogameOverAdditionIncidentsSchema,
} from '../components'

export const getAdditions = os
  .route({
    method: 'GET',
    path: '/additions',
    tags: ['Incidents'],
    summary: 'List additions',
    description: 'Get the latest additions.\n\nThis endpoint only shows unchanged objects.',
    successDescription: 'A list of created entities',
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
      type: v.optional(TypeOverAdditionIncidentsSchema),
      since: v.optional(IncidentModifiedAtSchema),
      videogame: v.optional(VideogameOverAdditionIncidentsSchema),
    }),
  )
  .output(AdditionIncidentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
