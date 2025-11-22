'use client';

import { useState } from 'react';

type Status = 'idle' | 'granted' | 'denied' | 'unsupported';

const readNotificationState = (): { status: Status; message: string } => {
  if (typeof window === 'undefined') {
    return {
      status: 'idle',
      message: 'فعّل الإشعارات ليصلك التنبيه فور إضافة فتوى جديدة.',
    };
  }

  if (!('Notification' in window)) {
    return {
      status: 'unsupported',
      message: 'المتصفح الحالي لا يدعم الإشعارات.',
    };
  }

  const currentStatus = Notification.permission as Status;
  return {
    status: currentStatus,
    message:
      currentStatus === 'granted'
        ? 'ستصلك تنبيهات عند إضافة فتاوى جديدة.'
        : 'فعّل الإشعارات ليصلك التنبيه فور إضافة فتوى جديدة.',
  };
};

export function NotificationToggle() {
  const [state, setState] = useState(readNotificationState);

  const enableNotifications = async () => {
    if (typeof window === 'undefined') return;
    if (!('Notification' in window)) {
      setState({
        status: 'unsupported',
        message: 'المتصفح الحالي لا يدعم الإشعارات.',
      });
      return;
    }

    if (Notification.permission === 'granted') {
      setState({
        status: 'granted',
        message: 'الإشعارات مفعّلة بالفعل.',
      });
      return;
    }

    const permission = await Notification.requestPermission();
    setState({
      status: permission as Status,
      message:
        permission === 'granted'
          ? 'تم تفعيل الإشعارات بنجاح.'
          : 'لم يتم تفعيل الإشعارات.',
    });
  };

  return (
    <div className="flex flex-col gap-2 rounded-3xl border border-dashed border-primary/30 bg-accent/70 p-5 text-sm text-muted md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-semibold text-primary">إشعارات الفتاوى الجديدة</p>
        <p>{state.message}</p>
      </div>
      <button
        type="button"
        disabled={state.status === 'unsupported'}
        onClick={enableNotifications}
        className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white shadow transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        تفعيل الإشعارات
      </button>
    </div>
  );
}
