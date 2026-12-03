import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPublicHistory = os
  .route({
    method: 'GET',
    path: '/public/history',
    tags: ['default'],
    summary: 'Wetter 2021 für Berlin, Reichstag',
    description:
      'Abfrage der Wettervorhersage für einen Ort, der entweder durch Angabe eines Suchbegriffs mit dem Parameter `q` oder durch Geo-Koordinaten in den Parametern `lat` und `lon` spezifiziert wird.',
  })
  .input(type({ 'q?': type('string'), 'from?': type('string'), 'to?': type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
