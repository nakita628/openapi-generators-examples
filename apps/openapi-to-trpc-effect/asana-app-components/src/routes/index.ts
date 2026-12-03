import { initTRPC } from '@trpc/server'
import { widgetMetadataUrlPathPlaceholderRouter } from './widget-metadata-url-path-placeholder'
import { resourceAttachUrlPathPlaceholderRouter } from './resource-attach-url-path-placeholder'
import { resourceTypeaheadUrlPathPlaceholderRouter } from './resource-typeahead-url-path-placeholder'
import { formMetadataUrlPathPlaceholderRouter } from './form-metadata-url-path-placeholder'
import { modalFormTypeaheadUrlPathPlaceholderRouter } from './modal-form-typeahead-url-path-placeholder'
import { ruleActionTypeaheadUrlPathPlaceholderRouter } from './rule-action-typeahead-url-path-placeholder'
import { onChangeCallbackPathPlaceholderRouter } from './on-change-callback-path-placeholder'
import { onSubmitCallbackPathPlaceholderRouter } from './on-submit-callback-path-placeholder'
import { runActionUrlPathPlaceholderRouter } from './run-action-url-path-placeholder'
import { actionMetadataUrlPathPlaceholderRouter } from './action-metadata-url-path-placeholder'
import { actionOnChangeCallbackPathPlaceholderRouter } from './action-on-change-callback-path-placeholder'
import { actionOnSubmitCallbackPathPlaceholderRouter } from './action-on-submit-callback-path-placeholder'

const t = initTRPC.create()

export const appRouter = t.router({
  widgetMetadataUrlPathPlaceholder: widgetMetadataUrlPathPlaceholderRouter,
  resourceAttachUrlPathPlaceholder: resourceAttachUrlPathPlaceholderRouter,
  resourceTypeaheadUrlPathPlaceholder: resourceTypeaheadUrlPathPlaceholderRouter,
  formMetadataUrlPathPlaceholder: formMetadataUrlPathPlaceholderRouter,
  modalFormTypeaheadUrlPathPlaceholder: modalFormTypeaheadUrlPathPlaceholderRouter,
  ruleActionTypeaheadUrlPathPlaceholder: ruleActionTypeaheadUrlPathPlaceholderRouter,
  onChangeCallbackPathPlaceholder: onChangeCallbackPathPlaceholderRouter,
  onSubmitCallbackPathPlaceholder: onSubmitCallbackPathPlaceholderRouter,
  runActionUrlPathPlaceholder: runActionUrlPathPlaceholderRouter,
  actionMetadataUrlPathPlaceholder: actionMetadataUrlPathPlaceholderRouter,
  actionOnChangeCallbackPathPlaceholder: actionOnChangeCallbackPathPlaceholderRouter,
  actionOnSubmitCallbackPathPlaceholder: actionOnSubmitCallbackPathPlaceholderRouter,
})
