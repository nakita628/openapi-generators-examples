import { os } from '@orpc/server'
import {
  REPERTOIREcreatereponseSchema,
  REPERTOIREcreaterequestSchema,
  REPERTOIREmodifreponseSchema,
  REPERTOIREmodifrequestSchema,
} from '../components'

export const postRepertoire = os
  .route({
    method: 'POST',
    path: '/repertoire',
    tags: ['repertoire'],
    summary: 'Gestion repertoire (creation)',
    description:
      "Cree un nouveau répertoire et retourne son identifiant. Cet identifiant pourra être utilisé pour ajouter ou supprimer des numéros via l'API.",
    successDescription: 'Successful response',
  })
  .input(REPERTOIREcreaterequestSchema)
  .output(REPERTOIREcreatereponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepertoire = os
  .route({
    method: 'PUT',
    path: '/repertoire',
    tags: ['repertoire'],
    summary: 'Gestion repertoire (modification)',
    description: 'Ajoute ou supprime une liste de numéros à un répertoire existant.',
    successDescription: 'Successful response',
  })
  .input(REPERTOIREmodifrequestSchema)
  .output(REPERTOIREmodifreponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
