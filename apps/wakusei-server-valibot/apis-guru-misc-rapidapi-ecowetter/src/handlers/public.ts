import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPublicHistory = os
  .route({
    method: 'GET',
    path: '/public/history',
    tags: ['default'],
    summary: 'Wetter 2021 für Berlin, Reichstag',
    description:
      'Abfrage der Wettervorhersage für einen Ort, der entweder durch Angabe eines Suchbegriffs mit dem Parameter `q` oder durch Geo-Koordinaten in den Parametern `lat` und `lon` spezifiziert wird.',
  })
  .input(
    v.object({
      q: v.optional(v.string()),
      from: v.optional(v.string()),
      to: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
