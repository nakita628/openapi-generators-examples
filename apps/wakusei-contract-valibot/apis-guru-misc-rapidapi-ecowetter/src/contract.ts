import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getPublicHistory: oc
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
    .output(v.object({})),
}
