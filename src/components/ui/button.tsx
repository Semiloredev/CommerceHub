import { Button as BaseButton } from '@base-ui/react/button'
import type { ComponentProps } from 'react'

type ButtonProps = ComponentProps<typeof BaseButton>

/** Small Base UI button wrapper used by the app's accessible UI primitives. */
export function Button({ className = '', ...props }: ButtonProps) {
  return <BaseButton className={className} {...props} />
}
