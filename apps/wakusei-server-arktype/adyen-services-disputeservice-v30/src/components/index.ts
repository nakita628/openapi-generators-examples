import { type } from 'arktype'

export const AcceptDisputeRequestSchema = type({
  disputePspReference: type('string').describe('The PSP reference assigned to the dispute.'),
  merchantAccountCode: type('string').describe(
    'The merchant account identifier, for which you want to process the dispute transaction.',
  ),
})

export type AcceptDisputeRequestSchema = typeof AcceptDisputeRequestSchema.infer

export const DisputeServiceResultSchema = type({
  'errorMessage?': type('string').describe('The general error message.'),
  success: type('boolean').describe('Indicates whether the request succeeded.'),
})

export type DisputeServiceResultSchema = typeof DisputeServiceResultSchema.infer

export const AcceptDisputeResponseSchema = type({
  disputeServiceResult: DisputeServiceResultSchema.describe('The result of the dispute service.'),
})

export type AcceptDisputeResponseSchema = typeof AcceptDisputeResponseSchema.infer

export const DefendDisputeRequestSchema = type({
  defenseReasonCode: type('string').describe(
    'The defense reason code that was selected to defend this dispute.',
  ),
  disputePspReference: type('string').describe('The PSP reference assigned to the dispute.'),
  merchantAccountCode: type('string').describe(
    'The merchant account identifier, for which you want to process the dispute transaction.',
  ),
})

export type DefendDisputeRequestSchema = typeof DefendDisputeRequestSchema.infer

export const DefendDisputeResponseSchema = type({
  disputeServiceResult: DisputeServiceResultSchema.describe('The result of the dispute service.'),
})

export type DefendDisputeResponseSchema = typeof DefendDisputeResponseSchema.infer

export const DefenseDocumentSchema = type({
  content: type('string').describe('The content of the defense document.'),
  contentType: type('string').describe('The content type of the defense document.'),
  defenseDocumentTypeCode: type('string').describe(
    'The document type code of the defense document.',
  ),
})

export type DefenseDocumentSchema = typeof DefenseDocumentSchema.infer

export const DefenseDocumentTypeSchema = type({
  available: type('boolean').describe(
    "When **true**, you've successfully uploaded this type of defense document. When **false**, you haven't uploaded this defense document type.",
  ),
  defenseDocumentTypeCode: type('string').describe(
    'The document type code of the defense document.',
  ),
  requirementLevel: type('string').describe(
    'Indicates to what extent the defense document is required in the defense process.\n\nPossible values: \n\n* **Required**: You must supply the document.\n\n * **OneOrMore**: You must supply at least one of the documents with this label.\n\n* **Optional**: You can choose to supply the document.\n\n* **AlternativeRequired**: You must supply a generic defense document. To enable this functionality, contact our Support Team. When enabled, you can supply a generic defense document for all schemes.',
  ),
})

export type DefenseDocumentTypeSchema = typeof DefenseDocumentTypeSchema.infer

export const DefenseReasonSchema = type({
  'defenseDocumentTypes?': type(DefenseDocumentTypeSchema)
    .array()
    .describe(
      'Array of defense document types for a specific defense reason. Indicates the document types that you can submit to the schemes to defend this dispute, and whether they are required.',
    ),
  defenseReasonCode: type('string').describe(
    'The defense reason code that was selected to defend this dispute.',
  ),
  satisfied: type('boolean').describe(
    'Indicates if sufficient defense material has been supplied.',
  ),
})

export type DefenseReasonSchema = typeof DefenseReasonSchema.infer

export const DefenseReasonsRequestSchema = type({
  disputePspReference: type('string').describe('The PSP reference assigned to the dispute.'),
  merchantAccountCode: type('string').describe(
    'The merchant account identifier, for which you want to process the dispute transaction.',
  ),
})

export type DefenseReasonsRequestSchema = typeof DefenseReasonsRequestSchema.infer

export const DefenseReasonsResponseSchema = type({
  'defenseReasons?': type(DefenseReasonSchema)
    .array()
    .describe('The defense reasons that can be used to defend the dispute.'),
  disputeServiceResult: DisputeServiceResultSchema.describe('The result of the dispute service.'),
})

export type DefenseReasonsResponseSchema = typeof DefenseReasonsResponseSchema.infer

export const DeleteDefenseDocumentRequestSchema = type({
  defenseDocumentType: type('string').describe('The document type code of the defense document.'),
  disputePspReference: type('string').describe('The PSP reference assigned to the dispute.'),
  merchantAccountCode: type('string').describe(
    'The merchant account identifier, for which you want to process the dispute transaction.',
  ),
})

export type DeleteDefenseDocumentRequestSchema = typeof DeleteDefenseDocumentRequestSchema.infer

export const DeleteDefenseDocumentResponseSchema = type({
  disputeServiceResult: DisputeServiceResultSchema.describe('The result of the dispute service.'),
})

export type DeleteDefenseDocumentResponseSchema = typeof DeleteDefenseDocumentResponseSchema.infer

export const ServiceErrorSchema = type({
  'errorCode?': type('string').describe('The error code mapped to the error message.'),
  'errorType?': type('string').describe('The category of the error.'),
  'message?': type('string').describe('A short explanation of the issue.'),
  'pspReference?': type('string').describe('The PSP reference of the payment.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP response status.',
  ),
})

export type ServiceErrorSchema = typeof ServiceErrorSchema.infer

export const SupplyDefenseDocumentRequestSchema = type({
  defenseDocuments: type(DefenseDocumentSchema)
    .array()
    .describe('An array containing a list of the defense documents.'),
  disputePspReference: type('string').describe('The PSP reference assigned to the dispute.'),
  merchantAccountCode: type('string').describe(
    'The merchant account identifier, for which you want to process the dispute transaction.',
  ),
})

export type SupplyDefenseDocumentRequestSchema = typeof SupplyDefenseDocumentRequestSchema.infer

export const SupplyDefenseDocumentResponseSchema = type({
  disputeServiceResult: DisputeServiceResultSchema.describe('The result of the dispute service.'),
})

export type SupplyDefenseDocumentResponseSchema = typeof SupplyDefenseDocumentResponseSchema.infer
