import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ComptageReponseSchema,
  ComptageRequestSchema,
  CreditResponseSchema,
  HLRReponseSchema,
  HLRrequestSchema,
  LISTENOIREReponseSchema,
  REPERTOIREcreatereponseSchema,
  REPERTOIREcreaterequestSchema,
  REPERTOIREmodifreponseSchema,
  REPERTOIREmodifrequestSchema,
  SMSReponseSchema,
  SMSRequestSchema,
  ShortlinkRequestSchema,
  ShortlinkResponseSchema,
  SmsUniqueRequestSchema,
  SubaccountAddRequestSchema,
  SubaccountAddResponseSchema,
  SubaccountRequestSchema,
  SubaccountResponseSchema,
} from './components'

export const contract = {
  getCampagne: oc
    .route({
      method: 'GET',
      path: '/campagne',
      tags: ['campagne'],
      summary: 'Retourne les SMS envoyés sur une période donnée',
      description:
        "Retourne les SMS envoyés sur une période donnée en fonction d'une date de début et d'une date de fin. \n\nLes dates sont au format YYYY-MM-DD hh:mm. \n\nLe fichier rapport de campagne est sous la forme d'un fichier zip + contenant un fichier csv contenant le détail des envois.\n",
      successDescription: 'Successful response',
    })
    .input(
      type({
        keyid: type('string'),
        rapportCampagne: type("'1'"),
        date_deb: type('string'),
        date_fin: type('string'),
      }),
    )
    .output(type('File')),
  postComptage: oc
    .route({
      method: 'POST',
      path: '/comptage',
      tags: ['comptage'],
      summary: 'Compter le nombre de caractère ',
      description: 'Compte le nombre de SMS necessaire à un envoi',
      successDescription: 'Reponse OK',
    })
    .input(ComptageRequestSchema)
    .output(ComptageReponseSchema),
  getCredit: oc
    .route({
      method: 'GET',
      path: '/credit',
      tags: ['credit'],
      summary: 'Interrogation credit',
      description: 'Retourne le credit existant associe au compte.\n',
      successDescription: 'Successful response',
    })
    .input(type({ keyid: type('string'), credit: type("'1' | '2'") }))
    .output(CreditResponseSchema),
  postDellistenoire: oc
    .route({
      method: 'POST',
      path: '/dellistenoire',
      tags: ['delListeNoire'],
      summary: 'Ajoute un numero en liste noire',
      description: 'Supprime un numero en liste noire',
      successDescription: 'Successful response',
    })
    .input(type({ keyid: type('string'), delListeNoire: type("'1'"), num: type('string') }))
    .output(LISTENOIREReponseSchema),
  postGetlistenoire: oc
    .route({
      method: 'POST',
      path: '/getlistenoire',
      tags: ['getListeNoire'],
      summary: 'Retourne le liste noire',
      description: 'Retourne un fichier csv zippé contenant la liste noire',
      successDescription: 'Successful response',
    })
    .input(type({ keyid: type('string'), getListeNoire: type("'1'") }))
    .output(type('File')),
  postHlr: oc
    .route({
      method: 'POST',
      path: '/hlr',
      tags: ['hlr'],
      summary: "Vérifier la validité d'un numéro",
      description: 'Réalise un lookup HLR sur les numéros \n',
      successDescription: 'Reponse OK',
    })
    .input(HLRrequestSchema)
    .output(HLRReponseSchema),
  postRepertoire: oc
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
    .output(REPERTOIREcreatereponseSchema),
  putRepertoire: oc
    .route({
      method: 'PUT',
      path: '/repertoire',
      tags: ['repertoire'],
      summary: 'Gestion repertoire (modification)',
      description: 'Ajoute ou supprime une liste de numéros à un répertoire existant.',
      successDescription: 'Successful response',
    })
    .input(REPERTOIREmodifrequestSchema)
    .output(REPERTOIREmodifreponseSchema),
  postSetlistenoire: oc
    .route({
      method: 'POST',
      path: '/setlistenoire',
      tags: ['setListeNoire'],
      summary: 'Ajoute un numero en liste noire',
      description:
        "Ajoute un numero en liste noire. Une fois ajouté, les requêtes d'envoi de SMS marketing vers ce numéro seront refusées.",
      successDescription: 'Successful response',
    })
    .input(type({ keyid: type('string'), setlisteNoire: type("'1'"), num: type('string') }))
    .output(LISTENOIREReponseSchema),
  postShortlink: oc
    .route({
      method: 'POST',
      path: '/shortlink',
      tags: ['add shortlink'],
      summary: 'add a shortlink',
      description: 'add a shortlink',
      successDescription: 'Reponse OK',
    })
    .input(ShortlinkRequestSchema)
    .output(ShortlinkResponseSchema),
  postSms: oc
    .route({
      method: 'POST',
      path: '/sms',
      tags: ['sms'],
      summary: 'Envoyer un sms',
      description: 'Envoi un sms vers un unique destinataire',
      successDescription: 'Reponse OK',
    })
    .input(SmsUniqueRequestSchema)
    .output(SMSReponseSchema),
  postSmsmulti: oc
    .route({
      method: 'POST',
      path: '/smsmulti',
      tags: ['sms'],
      summary: 'Envoyer des SMS',
      description: 'Envoi de SMS vers 1 ou plusieurs destinataires\n',
      successDescription: 'Reponse OK',
    })
    .input(SMSRequestSchema)
    .output(SMSReponseSchema),
  postSubaccount: oc
    .route({
      method: 'POST',
      path: '/subaccount',
      tags: ['add subaccount'],
      summary: 'Ajoute un sous compte',
      description: 'Ajoute un sous compte',
      successDescription: 'Reponse OK',
    })
    .input(SubaccountAddRequestSchema)
    .output(SubaccountAddResponseSchema),
  putSubaccount: oc
    .route({
      method: 'PUT',
      path: '/subaccount',
      tags: ['edit subaccount'],
      summary: 'Edit a subaccount',
      description: 'Edit a subaccount',
      successDescription: 'Reponse OK',
    })
    .input(SubaccountRequestSchema)
    .output(SubaccountResponseSchema),
}
