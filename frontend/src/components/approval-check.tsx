'use client';

import { ReactNode } from 'react';

interface ApprovalCheckProps {
  children: (approved: boolean) => ReactNode;
}

/**
 * ApprovalCheck component - DEPRECATED
 *
 * This component is kept for backward compatibility but no longer enforces
 * approval requirements. The platform now operates with open access.
 *
 * All users are automatically considered "approved" and can create copy
 * relationships without manual approval.
 */
export function ApprovalCheck({ children }: ApprovalCheckProps) {
  // Always return approved=true since we removed gated access
  return <>{children(true)}</>;
}
