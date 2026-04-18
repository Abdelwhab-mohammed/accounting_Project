/* =============================================================
   LEDGER — Complete Accounting System
   app.js — Vanilla JavaScript, no dependencies
   ============================================================= */

'use strict';

// =============================================================
// 1. STATE & CONSTANTS
// =============================================================
const KEYS = {
  accounts:      'acct_chartOfAccounts',
  entries:       'acct_journalEntries',
  nextEntryId:   'acct_nextEntryId',
  darkMode:      'acct_darkMode',
};

const ACCOUNT_TYPES = ['Asset', 'Liability', 'Equity', 'Revenue', 'Expense'];

// Natural credit-balance types (credit > debit = positive balance)
const CREDIT_NORMAL = new Set(['Liability', 'Equity', 'Revenue']);


const DEFAULT_ACCOUNTS = [

   { code: '1', name: 'الأصول', type: 'Asset' },

  { code: '101', name: 'الأصول الثابتة', type: 'Asset' },

  // ===== ثلاجات التبريد =====
  { code: '101001', name: 'الأصول الثابتة - ثلاجات التبريد', type: 'Asset' },

  { code: '101001001', name: 'الأصول الثابتة - ثلاجة التبريد - ', type: 'Asset' },
  { code: '101001002', name: 'الأصول الثابتة - ثلاجة التبريد - ', type: 'Asset' },
  { code: '101001003', name: 'الأصول الثابتة - ثلاجة التبريد - ', type: 'Asset' },
  { code: '101001004', name: 'الأصول الثابتة - ثلاجة التبريد - ', type: 'Asset' },
  { code: '101001005', name: 'الأصول الثابتة - ثلاجة التبريد - ', type: 'Asset' },
  { code: '101001006', name: 'الأصول الثابتة - ثلاجة التبريد - ', type: 'Asset' },
  { code: '101001007', name: 'الأصول الثابتة - ثلاجة التبريد - ', type: 'Asset' },
  { code: '101001008', name: 'الأصول الثابتة - ثلاجة التبريد - ', type: 'Asset' },
  { code: '101001009', name: 'الأصول الثابتة - ثلاجة التبريد - ', type: 'Asset' },
  { code: '101001010', name: 'الأصول الثابتة - ثلاجة التبريد - ', type: 'Asset' },

  // ===== كباسات التبريد =====
  { code: '101002', name: 'الأصول الثابتة - كباسات التبريد', type: 'Asset' },

  { code: '101002001', name: 'الأصول الثابتة - كباتسات تبريد - ', type: 'Asset' },
  { code: '101002002', name: 'الأصول الثابتة - كباتسات تبريد - ', type: 'Asset' },
  { code: '101002003', name: 'الأصول الثابتة - كباتسات تبريد - ', type: 'Asset' },
  { code: '101002004', name: 'الأصول الثابتة - كباتسات تبريد - ', type: 'Asset' },
  { code: '101002005', name: 'الأصول الثابتة - كباتسات تبريد - ', type: 'Asset' },
  { code: '101002006', name: 'الأصول الثابتة - كباتسات تبريد - ', type: 'Asset' },
  { code: '101002007', name: 'الأصول الثابتة - كباتسات تبريد - ', type: 'Asset' },
  { code: '101002008', name: 'الأصول الثابتة - كباتسات تبريد - ', type: 'Asset' },
  { code: '101002009', name: 'الأصول الثابتة - كباتسات تبريد - ', type: 'Asset' },
  { code: '101002010', name: 'الأصول الثابتة - كباتسات تبريد - ', type: 'Asset' },{ code: '101003', name: 'الأصول الثابتة - كمبيوتر و طابعات و برامج', type: 'Asset' },

  { code: '101003001', name: 'الأصول الثابتة - كمبيوتر  وطابعات - Lap top', type: 'Asset' },
  { code: '101003002', name: 'الأصول الثابتة - كمبيوتر  وطابعات - Disk top', type: 'Asset' },
  { code: '101003003', name: 'الأصول الثابتة - كمبيوتر  وطابعات -  طابعات', type: 'Asset' },
  { code: '101003004', name: 'الأصول الثابتة - كمبيوتر  وطابعات - ماكينة تصوير', type: 'Asset' },
  { code: '101003005', name: 'الأصول الثابتة - كمبيوتر  وطابعات -  تابلت', type: 'Asset' },
  { code: '101003006', name: 'الأصول الثابتة - كمبيوتر  وطابعات - ', type: 'Asset' },
  { code: '101003007', name: 'الأصول الثابتة - كمبيوتر  وطابعات - ', type: 'Asset' },
  { code: '101003008', name: 'الأصول الثابتة - كمبيوتر  وطابعات - ', type: 'Asset' },
  { code: '101003009', name: 'الأصول الثابتة - كمبيوتر  وطابعات - ', type: 'Asset' },
  { code: '101003010', name: 'الأصول الثابتة - كمبيوتر  وطابعات - ', type: 'Asset' },

  // ===== ماكينات التعبئة و التغليف =====
  { code: '101004', name: 'الأصول الثابتة - ماكينات التعبئة و التغليف', type: 'Asset' },

  { code: '101004001', name: 'الأصول الثابتة - ماكينات التعبئة و التغليف - ', type: 'Asset' },
  { code: '101004002', name: 'الأصول الثابتة - ماكينات التعبئة و التغليف - ', type: 'Asset' },
  { code: '101004003', name: 'الأصول الثابتة - ماكينات التعبئة و التغليف - ', type: 'Asset' },
  { code: '101004004', name: 'الأصول الثابتة - ماكينات التعبئة و التغليف - ', type: 'Asset' },
  { code: '101004005', name: 'الأصول الثابتة - ماكينات التعبئة و التغليف - ', type: 'Asset' },
  { code: '101004006', name: 'الأصول الثابتة - ماكينات التعبئة و التغليف - ', type: 'Asset' },
  { code: '101004007', name: 'الأصول الثابتة - ماكينات التعبئة و التغليف - ', type: 'Asset' },
  { code: '101004008', name: 'الأصول الثابتة - ماكينات التعبئة و التغليف - ', type: 'Asset' },
  { code: '101004009', name: 'الأصول الثابتة - ماكينات التعبئة و التغليف - ', type: 'Asset' },
  { code: '101004010', name: 'الأصول الثابتة - ماكينات التعبئة و التغليف - ', type: 'Asset' },

  // ===== الميزان الالكترونى =====
  { code: '101005', name: 'الأصول الثابتة -  الميزان الالكترونى', type: 'Asset' },

  { code: '101005001', name: 'الأصول الثابتة - الميزان الالكترونى - ', type: 'Asset' },
  { code: '101005002', name: 'الأصول الثابتة - الميزان الالكترونى - ', type: 'Asset' },
  { code: '101005003', name: 'الأصول الثابتة - الميزان الالكترونى - ', type: 'Asset' },
  { code: '101005004', name: 'الأصول الثابتة - الميزان الالكترونى - ', type: 'Asset' },
  { code: '101005005', name: 'الأصول الثابتة - الميزان الالكترونى - ', type: 'Asset' },
  { code: '101005006', name: 'الأصول الثابتة - الميزان الالكترونى - ', type: 'Asset' },
  { code: '101005007', name: 'الأصول الثابتة - الميزان الالكترونى - ', type: 'Asset' },
  { code: '101005008', name: 'الأصول الثابتة - الميزان الالكترونى - ', type: 'Asset' },
  { code: '101005009', name: 'الأصول الثابتة - الميزان الالكترونى - ', type: 'Asset' },
  { code: '101005010', name: 'الأصول الثابتة - الميزان الالكترونى - ', type: 'Asset' }, // ================== البنوك و النقدية ==================
  { code: '102', name: 'البنوك و النقدية', type: 'Asset' },

  // ===== حسابات البنوك =====
  { code: '102001', name: 'حسابات البنوك', type: 'Asset' },

  { code: '102001001', name: 'حساب بنك - CIB - بالجنية المصرى', type: 'Asset' },
  { code: '102001002', name: 'حساب بنك - CIB - بالدولار', type: 'Asset' },
  { code: '102001003', name: 'حساب بنك -  CPS - CIB', type: 'Asset' },
  { code: '102001004', name: 'حساب نقدية بالصندوق', type: 'Asset' },
  { code: '102001005', name: 'حساب بنك - ', type: 'Asset' },
  { code: '102001006', name: 'حساب بنك - ', type: 'Asset' },
  { code: '102001007', name: 'حساب بنك - ', type: 'Asset' },
  { code: '102001008', name: 'حساب بنك - ', type: 'Asset' },
  { code: '102001009', name: 'حساب بنك - ', type: 'Asset' },
  { code: '102001010', name: 'حساب بنك - ', type: 'Asset' },

  // ===== حسابات النقدية =====
  { code: '102002', name: 'حسابات النقدية', type: 'Asset' },

  { code: '102002001', name: 'نقدية بالخزينة - الرئيسية -  بالجنية المصرى', type: 'Asset' },
  { code: '102002002', name: 'نقدية بالخزينة - الرئيسية - بالدولار', type: 'Asset' },
  { code: '102002003', name: 'نقدية بالخزينة - الرئيسية - ', type: 'Asset' },
  { code: '102002004', name: 'نقدية بالخزينة - الرئيسية - ', type: 'Asset' },
  { code: '102002005', name: 'نقدية بالخزينة - الرئيسية - ', type: 'Asset' },
  { code: '102002006', name: 'نقدية بالخزينة - الرئيسية - ', type: 'Asset' },
  { code: '102002007', name: 'نقدية بالخزينة - الرئيسية - ', type: 'Asset' },
  { code: '102002008', name: 'نقدية بالخزينة - الرئيسية - ', type: 'Asset' },
  { code: '102002009', name: 'نقدية بالخزينة - الرئيسية - ', type: 'Asset' },
  { code: '102002010', name: 'نقدية بالخزينة - الرئيسية - ', type: 'Asset' },

  // ===== العهد المؤقتة =====
  { code: '102003', name: 'العهد المؤقتة', type: 'Asset' },

  { code: '102003001', name: 'العهد المؤقتة - ', type: 'Asset' },
  { code: '102003002', name: 'العهد المؤقتة - ', type: 'Asset' },
  { code: '102003003', name: 'العهد المؤقتة - ', type: 'Asset' },
  { code: '102003004', name: 'العهد المؤقتة - ', type: 'Asset' },
  { code: '102003005', name: 'العهد المؤقتة - ', type: 'Asset' },
  { code: '102003006', name: 'العهد المؤقتة - ', type: 'Asset' },
  { code: '102003007', name: 'العهد المؤقتة - ', type: 'Asset' },
  { code: '102003008', name: 'العهد المؤقتة - ', type: 'Asset' },
  { code: '102003009', name: 'العهد المؤقتة - ', type: 'Asset' },
  { code: '102003010', name: 'العهد المؤقتة - ', type: 'Asset' },

  // ================== العملاء ==================
  { code: '103', name: 'العملاء', type: 'Asset' },

  // ===== عملاء محليين =====
  { code: '103001', name: 'عملاء - محليين', type: 'Asset' },

  { code: '103001001', name: 'عملاء - محليين - ', type: 'Asset' },
  { code: '103001002', name: 'عملاء - محليين - ', type: 'Asset' },
  { code: '103001003', name: 'عملاء - محليين - ', type: 'Asset' },
  { code: '103001004', name: 'عملاء - محليين - ', type: 'Asset' },
  { code: '103001005', name: 'عملاء - محليين - ', type: 'Asset' },
  { code: '103001006', name: 'عملاء - محليين - ', type: 'Asset' },
  { code: '103001007', name: 'عملاء - محليين - ', type: 'Asset' },
  { code: '103001008', name: 'عملاء - محليين - ', type: 'Asset' },
  { code: '103001009', name: 'عملاء - محليين - ', type: 'Asset' },
  { code: '103001010', name: 'عملاء - محليين - ', type: 'Asset' },

  // ===== عملاء جملة =====
  { code: '103002', name: 'عملاء - جملة', type: 'Asset' },

  { code: '103002001', name: 'عملاء - جملة - ', type: 'Asset' },
  { code: '103002002', name: 'عملاء - جملة - ', type: 'Asset' },
  { code: '103002003', name: 'عملاء - جملة - ', type: 'Asset' },
  { code: '103002004', name: 'عملاء - جملة - ', type: 'Asset' },
  { code: '103002005', name: 'عملاء - جملة - ', type: 'Asset' },
  { code: '103002006', name: 'عملاء - جملة - ', type: 'Asset' },
  { code: '103002007', name: 'عملاء - جملة - ', type: 'Asset' },
  { code: '103002008', name: 'عملاء - جملة - ', type: 'Asset' },
  { code: '103002009', name: 'عملاء - جملة - ', type: 'Asset' },
  { code: '103002010', name: 'عملاء - جملة - ', type: 'Asset' },

  // ===== عملاء تصدير =====
  { code: '103003', name: 'عملاء - تصدير', type: 'Asset' },

  { code: '103003001', name: 'عملاء - تصدير -', type: 'Asset' },
  { code: '103003002', name: 'عملاء - تصدير -', type: 'Asset' },
  { code: '103003003', name: 'عملاء - تصدير -', type: 'Asset' },
  { code: '103003004', name: 'عملاء - تصدير -', type: 'Asset' },
  { code: '103003005', name: 'عملاء - تصدير -', type: 'Asset' },
  { code: '103003006', name: 'عملاء - تصدير -', type: 'Asset' },
  { code: '103003007', name: 'عملاء - تصدير -', type: 'Asset' },
  { code: '103003008', name: 'عملاء - تصدير -', type: 'Asset' },
  { code: '103003009', name: 'عملاء - تصدير -', type: 'Asset' },
  { code: '103003010', name: 'عملاء - تصدير -', type: 'Asset' },// ================== مدينون متنوعون ==================
  { code: '104', name: 'مدينون متنوعون', type: 'Asset' },

  // ===== الإيرادات المستحقة =====
  { code: '104001', name: 'الإيرادات المستحقة', type: 'Asset' },

  { code: '104001001', name: 'الإيرادات المستحقة -', type: 'Asset' },
  { code: '104001002', name: 'الإيرادات المستحقة -', type: 'Asset' },
  { code: '104001003', name: 'الإيرادات المستحقة -', type: 'Asset' },
  { code: '104001004', name: 'الإيرادات المستحقة -', type: 'Asset' },
  { code: '104001005', name: 'الإيرادات المستحقة -', type: 'Asset' },
  { code: '104001006', name: 'الإيرادات المستحقة -', type: 'Asset' },
  { code: '104001007', name: 'الإيرادات المستحقة -', type: 'Asset' },
  { code: '104001008', name: 'الإيرادات المستحقة -', type: 'Asset' },
  { code: '104001009', name: 'الإيرادات المستحقة -', type: 'Asset' },
  { code: '104001010', name: 'الإيرادات المستحقة -', type: 'Asset' },

  // ===== المصروفات المقدمة =====
  { code: '104002', name: 'المصروفات المقدمة', type: 'Asset' },

  { code: '104002001', name: 'مصروفات مقدمة - ', type: 'Asset' },
  { code: '104002002', name: 'مصروفات مقدمة - ', type: 'Asset' },
  { code: '104002003', name: 'مصروفات مقدمة - ', type: 'Asset' },
  { code: '104002004', name: 'مصروفات مقدمة - ', type: 'Asset' },
  { code: '104002005', name: 'مصروفات مقدمة - ', type: 'Asset' },
  { code: '104002006', name: 'مصروفات مقدمة - ', type: 'Asset' },
  { code: '104002007', name: 'مصروفات مقدمة - ', type: 'Asset' },
  { code: '104002008', name: 'مصروفات مقدمة - ', type: 'Asset' },
  { code: '104002009', name: 'مصروفات مقدمة - ', type: 'Asset' },
  { code: '104002010', name: 'مصروفات مقدمة - ', type: 'Asset' },

  // ===== تأمينات لدى الغير =====
  { code: '104003', name: 'تأمينات لدى الغير', type: 'Asset' },

  { code: '104003001', name: 'تأمينات لدى الغير -', type: 'Asset' },
  { code: '104003002', name: 'تأمينات لدى الغير -', type: 'Asset' },
  { code: '104003003', name: 'تأمينات لدى الغير -', type: 'Asset' },
  { code: '104003004', name: 'تأمينات لدى الغير -', type: 'Asset' },
  { code: '104003005', name: 'تأمينات لدى الغير -', type: 'Asset' },
  { code: '104003006', name: 'تأمينات لدى الغير -', type: 'Asset' },
  { code: '104003007', name: 'تأمينات لدى الغير -', type: 'Asset' },
  { code: '104003008', name: 'تأمينات لدى الغير -', type: 'Asset' },
  { code: '104003009', name: 'تأمينات لدى الغير -', type: 'Asset' },
  { code: '104003010', name: 'تأمينات لدى الغير -', type: 'Asset' },

  // ===== ضرائب مدينة =====
  { code: '104004', name: 'ضرائب مدينة', type: 'Asset' },

  { code: '104004001', name: 'ضرائب مدينة - خصم من المنبع', type: 'Asset' },
  { code: '104004002', name: 'ضرائب مدينة - ', type: 'Asset' },
  { code: '104004003', name: 'ضرائب مدينة - ', type: 'Asset' },
  { code: '104004004', name: 'ضرائب مدينة - ', type: 'Asset' },
  { code: '104004005', name: 'ضرائب مدينة - ', type: 'Asset' },
  { code: '104004006', name: 'ضرائب مدينة - ', type: 'Asset' },
  { code: '104004007', name: 'ضرائب مدينة - ', type: 'Asset' },
  { code: '104004008', name: 'ضرائب مدينة - ', type: 'Asset' },
  { code: '104004009', name: 'ضرائب مدينة - ', type: 'Asset' },
  { code: '104004010', name: 'ضرائب مدينة - ', type: 'Asset' },

  // ===== أرصدة مدينة أخرى =====
  { code: '104005', name: 'أرصدة مدينة أخرى', type: 'Asset' },

  { code: '104005001', name: 'أرصدة مدينة أخرى - سلف عاملين', type: 'Asset' },
  { code: '104005002', name: 'أرصدة مدينة أخرى -', type: 'Asset' },
  { code: '104005003', name: 'أرصدة مدينة أخرى - ', type: 'Asset' },
  { code: '104005004', name: 'أرصدة مدينة أخرى - ', type: 'Asset' },
  { code: '104005005', name: 'أرصدة مدينة أخرى - ', type: 'Asset' },
  { code: '104005006', name: 'أرصدة مدينة أخرى - ', type: 'Asset' },
  { code: '104005007', name: 'أرصدة مدينة أخرى - ', type: 'Asset' },
  { code: '104005008', name: 'أرصدة مدينة أخرى - ', type: 'Asset' },
  { code: '104005009', name: 'أرصدة مدينة أخرى - ', type: 'Asset' },
  { code: '104005010', name: 'أرصدة مدينة أخرى - ', type: 'Asset' },

  // ================== المخزون ==================
  { code: '105', name: 'المخزون', type: 'Asset' },

  // ===== مخزن 1 =====
  { code: '105001', name: 'مخزن - الثلاجة رقم 1', type: 'Asset' },

  { code: '105001001', name: 'مخزون - ثلاجة رقم 1 - تمور خام', type: 'Asset' },
  { code: '105001002', name: 'مخزون - ثلاجة رقم 1 - تمور تحت التشغيل', type: 'Asset' },
  { code: '105001003', name: 'مخزون - ثلاجة رقم 1 - تمور جاهزة للبيع', type: 'Asset' },
  { code: '105001004', name: 'مخزون - ثلاجة رقم 1 - ', type: 'Asset' },
  { code: '105001005', name: 'مخزون - ثلاجة رقم 1 - ', type: 'Asset' },
  { code: '105001006', name: 'مخزون - ثلاجة رقم 1 - ', type: 'Asset' },
  { code: '105001007', name: 'مخزون - ثلاجة رقم 1 - ', type: 'Asset' },
  { code: '105001008', name: 'مخزون - ثلاجة رقم 1 - ', type: 'Asset' },
  { code: '105001009', name: 'مخزون - ثلاجة رقم 1 - ', type: 'Asset' },
  { code: '105001010', name: 'مخزون - ثلاجة رقم 1 - ', type: 'Asset' },

  // ===== مخزن 2 =====
  { code: '105002', name: 'مخزن - الثلاجة رقم 2', type: 'Asset' },

  { code: '105002001', name: 'مخزون - ثلاجة رقم 2 - تمور خام', type: 'Asset' },
  { code: '105002002', name: 'مخزون - ثلاجة رقم 2 - تمور تحت التشغيل', type: 'Asset' },
  { code: '105002003', name: 'مخزون - ثلاجة رقم 2 - تمور جاهزة للبيع', type: 'Asset' }, // ================== تكملة المخزون ==================

  // ===== مخزن 2 (تكملة) =====
  { code: '105002004', name: 'مخزون - ثلاجة رقم 2 - ', type: 'Asset' },
  { code: '105002005', name: 'مخزون - ثلاجة رقم 2 - ', type: 'Asset' },
  { code: '105002006', name: 'مخزون - ثلاجة رقم 2 - ', type: 'Asset' },
  { code: '105002007', name: 'مخزون - ثلاجة رقم 2 - ', type: 'Asset' },
  { code: '105002008', name: 'مخزون - ثلاجة رقم 2 - ', type: 'Asset' },
  { code: '105002009', name: 'مخزون - ثلاجة رقم 2 - ', type: 'Asset' },
  { code: '105002010', name: 'مخزون - ثلاجة رقم 2 - ', type: 'Asset' },

  // ===== مخزن 3 =====
  { code: '105003', name: 'مخزن - الثلاجة رقم 3', type: 'Asset' },

  { code: '105003001', name: 'مخزون - ثلاجة رقم 3 - تمور خام', type: 'Asset' },
  { code: '105003002', name: 'مخزون - ثلاجة رقم 3 - تمور تحت التشغيل', type: 'Asset' },
  { code: '105003003', name: 'مخزون - ثلاجة رقم 3 - تمور جاهزة للبيع', type: 'Asset' },
  { code: '105003004', name: 'مخزون - ثلاجة رقم 3 - ', type: 'Asset' },
  { code: '105003005', name: 'مخزون - ثلاجة رقم 3 - ', type: 'Asset' },
  { code: '105003006', name: 'مخزون - ثلاجة رقم 3 - ', type: 'Asset' },
  { code: '105003007', name: 'مخزون - ثلاجة رقم 3 - ', type: 'Asset' },
  { code: '105003008', name: 'مخزون - ثلاجة رقم 3 - ', type: 'Asset' },
  { code: '105003009', name: 'مخزون - ثلاجة رقم 3 - ', type: 'Asset' },
  { code: '105003010', name: 'مخزون - ثلاجة رقم 3 - ', type: 'Asset' },

  // ===== مواد التعبئة و التغليف =====
  { code: '105004', name: 'مخزن - مواد التعبئة و التغليف', type: 'Asset' },

  { code: '105004001', name: 'مواد التعبئة و التغليف - كرتون', type: 'Asset' },
  { code: '105004002', name: 'مواد التعبئة و التغليف - ', type: 'Asset' },
  { code: '105004003', name: 'مواد التعبئة و التغليف - ', type: 'Asset' },
  { code: '105004004', name: 'مواد التعبئة و التغليف - ', type: 'Asset' },
  { code: '105004005', name: 'مواد التعبئة و التغليف - ', type: 'Asset' },
  { code: '105004006', name: 'مواد التعبئة و التغليف - ', type: 'Asset' },
  { code: '105004007', name: 'مواد التعبئة و التغليف - ', type: 'Asset' },
  { code: '105004008', name: 'مواد التعبئة و التغليف - ', type: 'Asset' },
  { code: '105004009', name: 'مواد التعبئة و التغليف - ', type: 'Asset' },
  { code: '105004010', name: 'مواد التعبئة و التغليف - ', type: 'Asset' },

  // ===== مواد و مهمات =====
  { code: '105005', name: 'مخزن - مواد ومهمات', type: 'Asset' },

  { code: '105005001', name: 'مواد و مهمات - ', type: 'Asset' },
  { code: '105005002', name: 'مواد و مهمات - ', type: 'Asset' },
  { code: '105005003', name: 'مواد و مهمات - ', type: 'Asset' },
  { code: '105005004', name: 'مواد و مهمات - ', type: 'Asset' },
  { code: '105005005', name: 'مواد و مهمات - ', type: 'Asset' },
  { code: '105005006', name: 'مواد و مهمات - ', type: 'Asset' },
  { code: '105005007', name: 'مواد و مهمات - ', type: 'Asset' },
  { code: '105005008', name: 'مواد و مهمات - ', type: 'Asset' },
  { code: '105005009', name: 'مواد و مهمات - ', type: 'Asset' },
  { code: '105005010', name: 'مواد و مهمات - ', type: 'Asset' },

  // ================== الالتزامات و حقوق الملكية ==================
  { code: '2', name: 'الإلتزامات و حقوق الكلمية', type: 'Liability' },

  // ===== رأس المال =====
  { code: '201', name: 'حسابات رأس المال', type: 'Equity' },

  { code: '201001', name: 'رأس المال المدفوع', type: 'Equity' },

  { code: '201001001', name: 'رأس المال - راس المال المدفوع', type: 'Equity' },
  { code: '201001002', name: 'رأس المال -', type: 'Equity' },
  { code: '201001003', name: 'رأس المال -', type: 'Equity' },
  { code: '201001004', name: 'رأس المال -', type: 'Equity' },
  { code: '201001005', name: 'رأس المال -', type: 'Equity' },
  { code: '201001006', name: 'رأس المال -', type: 'Equity' },
  { code: '201001007', name: 'رأس المال -', type: 'Equity' },
  { code: '201001008', name: 'رأس المال -', type: 'Equity' },
  { code: '201001009', name: 'رأس المال -', type: 'Equity' },
  { code: '201001010', name: 'رأس المال -', type: 'Equity' }, // ===== زيادة رأس المال =====
  { code: '201002', name: 'زيادة رأس المال', type: 'Equity' },

  { code: '201002001', name: 'زيادة رأس المال - ', type: 'Equity' },
  { code: '201002002', name: 'زيادة رأس المال - ', type: 'Equity' },
  { code: '201002003', name: 'زيادة رأس المال - ', type: 'Equity' },
  { code: '201002004', name: 'زيادة رأس المال - ', type: 'Equity' },
  { code: '201002005', name: 'زيادة رأس المال - ', type: 'Equity' },
  { code: '201002006', name: 'زيادة رأس المال - ', type: 'Equity' },
  { code: '201002007', name: 'زيادة رأس المال - ', type: 'Equity' },
  { code: '201002008', name: 'زيادة رأس المال - ', type: 'Equity' },
  { code: '201002009', name: 'زيادة رأس المال - ', type: 'Equity' },
  { code: '201002010', name: 'زيادة رأس المال - ', type: 'Equity' },

  // ===== الأرباح و الخسائر =====
  { code: '201003', name: 'الارباح و الخسائر', type: 'Equity' },

  { code: '201003001', name: 'الارباح و الخسائر - أرباح وخسائر العام', type: 'Equity' },
  { code: '201003002', name: 'الارباح و الخسائر - سنوات سابقة', type: 'Equity' },
  { code: '201003003', name: 'الارباح و الخسائر - تقييم حسابات جارية بالعملة الاجنبية', type: 'Equity' },
  { code: '201003004', name: 'الارباح و الخسائر - ', type: 'Equity' },
  { code: '201003005', name: 'الارباح و الخسائر - ', type: 'Equity' },
  { code: '201003006', name: 'الارباح و الخسائر - ', type: 'Equity' },
  { code: '201003007', name: 'الارباح و الخسائر - ', type: 'Equity' },
  { code: '201003008', name: 'الارباح و الخسائر - ', type: 'Equity' },
  { code: '201003009', name: 'الارباح و الخسائر - ', type: 'Equity' },
  { code: '201003010', name: 'الارباح و الخسائر - ', type: 'Equity' },

  // ================== التزامات غير متداولة ==================
  { code: '202', name: 'التزمات غير متداولة', type: 'Liability' },

  // ===== التزامات الإيجار =====
  { code: '202001', name: 'التزمات الايجار', type: 'Liability' },

  { code: '202001001', name: ' الايجار - ', type: 'Liability' },
  { code: '202001002', name: ' الايجار - ', type: 'Liability' },
  { code: '202001003', name: ' الايجار - ', type: 'Liability' },
  { code: '202001004', name: ' الايجار - ', type: 'Liability' },
  { code: '202001005', name: ' الايجار - ', type: 'Liability' },
  { code: '202001006', name: ' الايجار - ', type: 'Liability' },
  { code: '202001007', name: ' الايجار - ', type: 'Liability' },
  { code: '202001008', name: ' الايجار - ', type: 'Liability' },
  { code: '202001009', name: ' الايجار - ', type: 'Liability' },
  { code: '202001010', name: ' الايجار - ', type: 'Liability' },

  // ===== قروض طويلة الأجل =====
  { code: '202002', name: 'قروض طويلة الاجل', type: 'Liability' },

  { code: '202002001', name: ' قروض طويلة الاجل - ', type: 'Liability' },
  { code: '202002002', name: ' قروض طويلة الاجل - ', type: 'Liability' },
  { code: '202002003', name: ' قروض طويلة الاجل - ', type: 'Liability' },
  { code: '202002004', name: ' قروض طويلة الاجل - ', type: 'Liability' },
  { code: '202002005', name: ' قروض طويلة الاجل - ', type: 'Liability' },
  { code: '202002006', name: ' قروض طويلة الاجل - ', type: 'Liability' },
  { code: '202002007', name: ' قروض طويلة الاجل - ', type: 'Liability' },
  { code: '202002008', name: ' قروض طويلة الاجل - ', type: 'Liability' },
  { code: '202002009', name: ' قروض طويلة الاجل - ', type: 'Liability' },
  { code: '202002010', name: ' قروض طويلة الاجل - ', type: 'Liability' },

  // ================== التزامات متداولة ==================
  { code: '203', name: 'التزمات متداولة', type: 'Liability' },

  // ===== الموردين =====
  { code: '203001', name: 'الموردين', type: 'Liability' },

  { code: '203001001', name: 'الموردين - ', type: 'Liability' },
  { code: '203001002', name: 'الموردين - ', type: 'Liability' },
  { code: '203001003', name: 'الموردين - ', type: 'Liability' },
  { code: '203001004', name: 'الموردين - ', type: 'Liability' },
  { code: '203001005', name: 'الموردين - ', type: 'Liability' },
  { code: '203001006', name: 'الموردين - ', type: 'Liability' },
  { code: '203001007', name: 'الموردين - ', type: 'Liability' },
  { code: '203001008', name: 'الموردين - ', type: 'Liability' },
  { code: '203001009', name: 'الموردين - ', type: 'Liability' },
  { code: '203001010', name: 'الموردين - ', type: 'Liability' },// ===== المخصصات =====
  { code: '203002', name: 'المخصصات', type: 'Liability' },

  { code: '203002001', name: 'مخصصات - ', type: 'Liability' },
  { code: '203002002', name: 'مخصصات - ', type: 'Liability' },
  { code: '203002003', name: 'مخصصات - ', type: 'Liability' },
  { code: '203002004', name: 'مخصصات - ', type: 'Liability' },
  { code: '203002005', name: 'مخصصات - ', type: 'Liability' },
  { code: '203002006', name: 'مخصصات - ', type: 'Liability' },
  { code: '203002007', name: 'مخصصات - ', type: 'Liability' },
  { code: '203002008', name: 'مخصصات - ', type: 'Liability' },
  { code: '203002009', name: 'مخصصات - ', type: 'Liability' },
  { code: '203002010', name: 'مخصصات - ', type: 'Liability' },

  // ===== حساب جاري الشركاء =====
  { code: '203003', name: 'حساب جارى الشركاء', type: 'Liability' },

  { code: '203003001', name: 'حساب جارى الشركاء- ', type: 'Liability' },
  { code: '203003002', name: 'حساب جارى الشركاء- ', type: 'Liability' },
  { code: '203003003', name: 'حساب جارى الشركاء- ', type: 'Liability' },
  { code: '203003004', name: 'حساب جارى الشركاء- ', type: 'Liability' },
  { code: '203003005', name: 'حساب جارى الشركاء- ', type: 'Liability' },
  { code: '203003006', name: 'حساب جارى الشركاء- ', type: 'Liability' },
  { code: '203003007', name: 'حساب جارى الشركاء- ', type: 'Liability' },
  { code: '203003008', name: 'حساب جارى الشركاء- ', type: 'Liability' },
  { code: '203003009', name: 'حساب جارى الشركاء- ', type: 'Liability' },
  { code: '203003010', name: 'حساب جارى الشركاء- ', type: 'Liability' },

  // ===== ضرائب دائنة =====
  { code: '203004', name: 'ضرائب دائنة', type: 'Liability' },

  { code: '203004001', name: 'ضرائب دائنة - ضرائب القيمة المضافة', type: 'Liability' },
  { code: '203004002', name: 'ضرائب دائنة - ضرائب كسب العمل', type: 'Liability' },
  { code: '203004003', name: 'ضرائب دائنة - ضرائب الارباح التجارية و الصناعية 1%', type: 'Liability' },
  { code: '203004004', name: 'ضرائب دائنة - ضرائب الارباح التجارية و الصناعية 3%', type: 'Liability' },
  { code: '203004005', name: 'ضرائب دائنة - ضرائب الارباح التجارية و الصناعية 5%', type: 'Liability' },
  { code: '203004006', name: 'ضرائب دائنة -  ضرائب الدخل ( مصلحة الضرائب العامة )', type: 'Liability' },
  { code: '203004007', name: 'ضرائب دائنة -  المساهمة التكافلية - تأمين صحى', type: 'Liability' },
  { code: '203004008', name: 'ضرائب دائنة - ضريبة توزيعات أرباح', type: 'Liability' },
  { code: '203004009', name: 'ضرائب دائنة - ', type: 'Liability' },
  { code: '203004010', name: 'ضرائب دائنة - ', type: 'Liability' },

  // ===== المصروفات المستحقة =====
  { code: '203005', name: 'المصروفات المستحقة', type: 'Liability' },

  { code: '203005001', name: 'المصروفات المستحقة - صافى المرتبات المستحقة', type: 'Liability' },
  { code: '203005002', name: 'المصروفات المستحقة - إيجارات مستحقة', type: 'Liability' },
  { code: '203005003', name: 'المصروفات المستحقة - مصروفات مستحقة', type: 'Liability' },
  { code: '203005004', name: 'المصروفات المستحقة - ', type: 'Liability' },
  { code: '203005005', name: 'المصروفات المستحقة - ', type: 'Liability' },
  { code: '203005006', name: 'المصروفات المستحقة - ', type: 'Liability' },
  { code: '203005007', name: 'المصروفات المستحقة - ', type: 'Liability' },
  { code: '203005008', name: 'المصروفات المستحقة - ', type: 'Liability' },
  { code: '203005009', name: 'المصروفات المستحقة - ', type: 'Liability' },
  { code: '203005010', name: 'المصروفات المستحقة - ', type: 'Liability' },

  // ===== أرصدة دائنة أخرى =====
  { code: '203006', name: 'أرصدة دائنة اخرى - متنوعة', type: 'Liability' },

  { code: '203006001', name: 'أرصدة دائنة اخرى - حصة الشركة فى أرصدة دائنة اخرى', type: 'Liability' },
  { code: '203006002', name: 'أرصدة دائنة اخرى - حصة العامل فى أرصدة دائنة اخرى', type: 'Liability' },
  { code: '203006003', name: 'أرصدة دائنة اخرى - الهيئة القومية للتأمينات الاجتماعية', type: 'Liability' },
  { code: '203006004', name: 'أرصدة دائنة اخرى - صندوق الشهداء', type: 'Liability' },
  { code: '203006005', name: 'أرصدة دائنة اخرى - ضرائب مؤجلة', type: 'Liability' },
  { code: '203006006', name: 'أرصدة دائنة اخرى - مساهمة تكافلية افراد - اعانة كرونا', type: 'Liability' },
  { code: '203006007', name: 'أرصدة دائنة اخرى - ', type: 'Liability' },
  { code: '203006008', name: 'أرصدة دائنة اخرى - ', type: 'Liability' },
  { code: '203006009', name: 'أرصدة دائنة اخرى - ', type: 'Liability' },
  { code: '203006010', name: 'أرصدة دائنة اخرى - ', type: 'Liability' },

  // ===== مجمع الإهلاك =====
  { code: '203007', name: 'مجمع الإهلاك', type: 'Liability' },

  { code: '203007001', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007002', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007003', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007004', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007005', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007006', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007007', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007008', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007009', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007010', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007011', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007012', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007013', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007014', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007015', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007016', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007017', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007018', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007019', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },
  { code: '203007020', name: 'مجمع الإهلاك - الاصول الثابتة - ', type: 'Liability' },// ================== المصروفات ==================
  { code: '3', name: 'المصروفات', type: 'Expense' },

  // ===== مصروفات التشغيل =====
  { code: '301', name: 'مصروفات العمليات و التشغيل', type: 'Expense' },

  { code: '301001', name: 'مصروفات التشغيل', type: 'Expense' },

  { code: '301001001', name: 'مصروفات التشغيل -  تكلفة مبيعات  - تمور خام', type: 'Expense' },
  { code: '301001002', name: 'مصروفات التشغيل - تكلفة البضاعة - جاهزة للبيع', type: 'Expense' },
  { code: '301001003', name: 'مصروفات التشغيل - تحميل و تنزيل', type: 'Expense' },
  { code: '301001004', name: 'مصروفات التشغيل -  تبخير التمور', type: 'Expense' },
  { code: '301001005', name: 'مصروفات التشغيل -  نقل و نولون', type: 'Expense' },
  { code: '301001006', name: 'مصروفات التشغيل - إعاشة عمال', type: 'Expense' },
  { code: '301001007', name: 'مصروفات التشغيل -  أجور و مرتبات', type: 'Expense' },
  { code: '301001008', name: 'مصروفات التشغيل - تأمينات اجتماعية', type: 'Expense' },
  { code: '301001009', name: 'مصروفات التشغيل - ', type: 'Expense' },
  { code: '301001010', name: 'مصروفات التشغيل - ', type: 'Expense' },
  { code: '301001011', name: 'مصروفات التشغيل - ', type: 'Expense' },
  { code: '301001012', name: 'مصروفات التشغيل - ', type: 'Expense' },
  { code: '301001013', name: 'مصروفات التشغيل - ', type: 'Expense' },
  { code: '301001014', name: 'مصروفات التشغيل - ', type: 'Expense' },
  { code: '301001015', name: 'مصروفات التشغيل - ', type: 'Expense' },
  { code: '301001016', name: 'مصروفات التشغيل - ', type: 'Expense' },
  { code: '301001017', name: 'مصروفات التشغيل - ', type: 'Expense' },
  { code: '301001018', name: 'مصروفات التشغيل - ', type: 'Expense' },
  { code: '301001019', name: 'مصروفات التشغيل - ', type: 'Expense' },
  { code: '301001020', name: 'مصروفات التشغيل - ', type: 'Expense' },

  // ===== مصروفات عمومية و إدارية =====
  { code: '302', name: 'مصروفات الإدارة العامة', type: 'Expense' },

  { code: '302001', name: 'مصروفات عمومية و إدارية - وتسويقية', type: 'Expense' },

  { code: '302001001', name: 'مصروفات  عمومية - أجور و مرتبات', type: 'Expense' },
  { code: '302001002', name: 'مصروفات عمومية - إيجار المقر', type: 'Expense' },
  { code: '302001003', name: 'مصروفات عمومية - اتصالات و انترنت', type: 'Expense' },
  { code: '302001004', name: 'مصروفات عمومية - ادوات مكتبية وتصوير و أحبار', type: 'Expense' },
  { code: '302001005', name: 'مصروفات عمومية - مصاريف كمبيوتر ، وبرامج', type: 'Expense' },
  { code: '302001006', name: 'مصروفات عمومية - بوفية و ضيافة', type: 'Expense' },
  { code: '302001007', name: 'مصروفات عمومية - مصاريف سيارات', type: 'Expense' },
  { code: '302001008', name: 'مصروفات عمومية - كهرباء', type: 'Expense' },
  { code: '302001009', name: 'مصروفات عمومية - مستلزمات طبية', type: 'Expense' },
  { code: '302001010', name: 'مصروفات عمومية - أتعاب محاماه', type: 'Expense' },
  { code: '302001011', name: 'مصروفات عمومية - مصروفات وعمولات بنكية', type: 'Expense' },
  { code: '302001012', name: 'مصروفات عمومية - ', type: 'Expense' },
  { code: '302001013', name: 'مصروفات عمومية - تأمينات اجتماعية', type: 'Expense' },
  { code: '302001014', name: 'مصروفات عمومية - مراقبين حسابات', type: 'Expense' },
  { code: '302001015', name: 'مصروفات عمومية - انتقالات', type: 'Expense' },
  { code: '302001016', name: 'مصروفات عمومية - إكراميات', type: 'Expense' },
  { code: '302001017', name: 'مصروفات عمومية - مصاريف إدارية متنوعة', type: 'Expense' },
  { code: '302001018', name: 'مصروفات عمومية - دعاية و إعلان', type: 'Expense' },
  { code: '302001019', name: 'مصروفات عمومية - مصروف اهلاك الاصول الثابتة', type: 'Expense' },
  { code: '302001020', name: 'مصروفات عمومية - رسوم - دمغات - غرامات', type: 'Expense' },
  { code: '302001021', name: 'مصروفات عمومية - رسوم طريق', type: 'Expense' },
  { code: '302001022', name: 'مصروفات عمومية - مصروفات بريدية', type: 'Expense' },
  { code: '302001023', name: 'مصروفات عمومية - ', type: 'Expense' },
  { code: '302001024', name: 'مصروفات عمومية - استشارات و خدمات تأمينية', type: 'Expense' },
  { code: '302001025', name: 'مصروفات عمومية -  حوافز و مكافأت', type: 'Expense' },
  { code: '302001026', name: 'مصروفات عمومية -  مصروفات سفر', type: 'Expense' },
  { code: '302001027', name: 'مصروفات عمومية - مصاريف صيانة و نظافة', type: 'Expense' },
  { code: '302001028', name: 'مصروفات عمومية - مساهمة تكافلية - تأمين صحى', type: 'Expense' },
  { code: '302001029', name: 'مصروفات عمومية -', type: 'Expense' },
  { code: '302001030', name: 'مصروفات عمومية - ', type: 'Expense' },
  { code: '302001031', name: 'مصروفات عمومية - ', type: 'Expense' },
  { code: '302001032', name: 'مصروفات عمومية - ', type: 'Expense' },
  { code: '302001033', name: 'مصروفات عمومية - ', type: 'Expense' },
  { code: '302001034', name: 'مصروفات عمومية - ', type: 'Expense' },
  { code: '302001035', name: 'مصروفات عمومية - ', type: 'Expense' },
  { code: '302001036', name: 'مصروفات عمومية - ', type: 'Expense' },
  { code: '302001037', name: 'مصروفات عمومية - ', type: 'Expense' },
  { code: '302001038', name: 'مصروفات عمومية - ', type: 'Expense' },
  { code: '302001039', name: 'مصروفات عمومية - ', type: 'Expense' },
  { code: '302001040', name: 'مصروفات عمومية - ', type: 'Expense' },

  // ================== الإيرادات ==================
  { code: '4', name: 'الإيردادت', type: 'Revenue' },

  // ===== إيرادات مباشرة =====
  { code: '401', name: 'إيرادات مباشرة', type: 'Revenue' },

  { code: '401001', name: 'إيرادات المشاريع', type: 'Revenue' },

  { code: '401001001', name: 'إيرادات - مبيعات تمور خام', type: 'Revenue' },
  { code: '401001002', name: 'إيرادات - مبيعات  تمود جاهزة للبيع', type: 'Revenue' },
  { code: '401001003', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001004', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001005', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001006', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001007', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001008', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001009', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001010', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001011', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001012', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001013', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001014', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001015', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001016', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001017', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001018', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001019', name: 'إيرادات -', type: 'Revenue' },
  { code: '401001020', name: 'إيرادات -', type: 'Revenue' },

  // ===== إيرادات غير مباشرة =====
  { code: '402', name: 'الإيرادات غير مباشرة', type: 'Revenue' },

  { code: '402001', name: 'إيرادات غير مباشرة', type: 'Revenue' },

  { code: '402001001', name: 'إيرادات غير مباشرة - فوائد بنكية', type: 'Revenue' },
  { code: '402001002', name: 'إيرادات غير مباشرة - خصم مكتسب', type: 'Revenue' },
  { code: '402001003', name: 'إيرادات غير مباشرة - ارباح وخسائر تقيم عملة', type: 'Revenue' },
  { code: '402001004', name: 'إيرادات غير مباشرة -  فوائد مكتسبة', type: 'Revenue' },
  { code: '402001005', name: 'إيرادات غير مباشرة - ', type: 'Revenue' },
  { code: '402001006', name: 'إيرادات غير مباشرة - ', type: 'Revenue' },
  { code: '402001007', name: 'إيرادات غير مباشرة - ', type: 'Revenue' },
  { code: '402001008', name: 'إيرادات غير مباشرة - ', type: 'Revenue' },
  { code: '402001009', name: 'إيرادات غير مباشرة - ', type: 'Revenue' },
  { code: '402001010', name: 'إيرادات غير مباشرة - ', type: 'Revenue' },
]; 

let STATE = {
  accounts:    [],
  entries:     [],
  nextEntryId: 1,
};

// =============================================================
// 2. LOCAL STORAGE HELPERS
// =============================================================
function loadState() {
  try {
    const accounts = localStorage.getItem(KEYS.accounts);
    const entries  = localStorage.getItem(KEYS.entries);
    const nextId   = localStorage.getItem(KEYS.nextEntryId);

    STATE.accounts    = accounts ? JSON.parse(accounts) : null;
    STATE.entries     = entries  ? JSON.parse(entries)  : [];
    STATE.nextEntryId = nextId   ? parseInt(nextId, 10) : 1;

    // Seed default accounts on first run
    if (!STATE.accounts || STATE.accounts.length === 0) {
      STATE.accounts = JSON.parse(JSON.stringify(DEFAULT_ACCOUNTS));
    }
  } catch (e) {
    console.error('Failed to load state:', e);
    STATE.accounts    = JSON.parse(JSON.stringify(DEFAULT_ACCOUNTS));
    STATE.entries     = [];
    STATE.nextEntryId = 1;
  }
}

function saveAccounts() {
  localStorage.setItem(KEYS.accounts, JSON.stringify(STATE.accounts));
}

function saveEntries() {
  localStorage.setItem(KEYS.entries, JSON.stringify(STATE.entries));
  localStorage.setItem(KEYS.nextEntryId, String(STATE.nextEntryId));
}

// =============================================================
// 3. UTILITIES
// =============================================================
function fmt(n) {
  const num = parseFloat(n) || 0;
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtSigned(n) {
  const num = parseFloat(n) || 0;
  return (num < 0 ? '-' : '') + Math.abs(num).toLocaleString('en-US', {
    minimumFractionDigits: 2, maximumFractionDigits: 2
  });
}

function parseNum(val) {
  const n = parseFloat(String(val).replace(/,/g, ''));
  return isNaN(n) ? 0 : n;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// =============================================================
// 4. TOASTS
// =============================================================
const toastContainer = () => document.getElementById('toast-container');

function showToast(message, type = 'info') {
  const icons = { success: '✓', error: '✕', info: '!' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type] || '!'}</span><span>${escHtml(message)}</span>`;
  toastContainer().appendChild(toast);

  setTimeout(() => {
    toast.classList.add('dismissing');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, 4000);
}

// =============================================================
// 5. CSV EXPORT UTILITY
// =============================================================
function downloadCSV(headers, rows, filename) {
  const escape = v => {
    const s = String(v == null ? '' : v);
    return s.includes(',') || s.includes('"') || s.includes('\n')
      ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [headers.map(escape).join(',')];
  rows.forEach(r => lines.push(r.map(escape).join(',')));
  const blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast(`Exported ${filename}`, 'success');
}

// =============================================================
// 6. DARK MODE
// =============================================================
function initDarkMode() {
  const saved = localStorage.getItem(KEYS.darkMode) || 'light';
  applyTheme(saved);

  document.getElementById('darkToggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(KEYS.darkMode, next);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('darkIcon').textContent = theme === 'dark' ? '☀' : '☾';
}

// =============================================================
// 7. SPA NAVIGATION
// =============================================================
const PAGE_RENDERS = {};

function initNavigation() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(link.dataset.page);
    });
  });
}

function navigateTo(pageId) {
  // Update nav links
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === pageId);
  });

  // Hide all pages
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active', 'visible');
  });

  // Show target with transition
  const target = document.getElementById(pageId);
  if (!target) return;
  target.classList.add('active');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      target.classList.add('visible');
    });
  });

  // Trigger page-specific render
  if (PAGE_RENDERS[pageId]) PAGE_RENDERS[pageId]();
}

// =============================================================
// 8. CHART OF ACCOUNTS
// =============================================================
function initCoA() {
  document.getElementById('addAccountBtn').addEventListener('click', handleAddAccount);
  document.getElementById('coaSearch').addEventListener('input', e => {
    renderCoATable(e.target.value.trim());
  });
  document.getElementById('exportCoaBtn').addEventListener('click', exportCoaCSV);

  // Event delegation for edit and delete buttons
  document.getElementById('coaTableBody').addEventListener('click', e => {
    const delBtn  = e.target.closest('[data-delete-code]');
    const editBtn = e.target.closest('[data-edit-code]');
    if (delBtn)  handleDeleteAccount(delBtn.dataset.deleteCode);
    if (editBtn) openEditModal(editBtn.dataset.editCode);
  });

  // Wire up edit modal
  initEditModal();
}

function handleAddAccount() {
  const code = document.getElementById('coaCode').value.trim();
  const name = document.getElementById('coaName').value.trim();
  const type = document.getElementById('coaType').value;

  if (!code) { showToast('Account code is required.', 'error'); return; }
  if (!name) { showToast('Account name is required.', 'error'); return; }
  if (!type) { showToast('Please select an account type.', 'error'); return; }

  if (STATE.accounts.find(a => a.code === code)) {
    showToast(`Account code "${code}" already exists.`, 'error');
    return;
  }

  STATE.accounts.push({ code, name, type });
  STATE.accounts.sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }));
  saveAccounts();

  document.getElementById('coaCode').value = '';
  document.getElementById('coaName').value = '';
  document.getElementById('coaType').value = '';

  renderCoATable();
  refreshJournalDropdowns();
  showToast(`Account "${code} — ${name}" added.`, 'success');
}

function handleDeleteAccount(code) {
  const usedIn = STATE.entries.some(e => e.lines.some(l => l.accountCode === code));
  if (usedIn) {
    showToast(`Cannot delete account "${code}" — it is referenced in journal entries.`, 'error');
    return;
  }
  const acc = STATE.accounts.find(a => a.code === code);
  if (!acc) return;
  if (!confirm(`Delete account "${code} — ${acc.name}"? This cannot be undone.`)) return;

  STATE.accounts = STATE.accounts.filter(a => a.code !== code);
  saveAccounts();
  renderCoATable();
  refreshJournalDropdowns();
  showToast(`Account "${code}" deleted.`, 'info');
}

// =============================================================
// 8b. EDIT ACCOUNT MODAL
// =============================================================
let _editOriginalCode = null;

function initEditModal() {
  document.getElementById('editModalClose').addEventListener('click',  closeEditModal);
  document.getElementById('editModalCancel').addEventListener('click', closeEditModal);
  document.getElementById('editModalSave').addEventListener('click',   handleSaveEdit);

  // Close on backdrop click
  document.getElementById('editAccountModal').addEventListener('click', e => {
    if (e.target === document.getElementById('editAccountModal')) closeEditModal();
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeEditModal();
  });
}

function openEditModal(code) {
  const acc = STATE.accounts.find(a => a.code === code);
  if (!acc) return;

  _editOriginalCode = code;

  const usedInEntries = STATE.entries.some(e => e.lines.some(l => l.accountCode === code));

  const codeInput = document.getElementById('editCode');
  codeInput.value    = acc.code;
  codeInput.disabled = usedInEntries;   // lock code if referenced in entries

  document.getElementById('editCodeNote').textContent =
    usedInEntries ? '⚠ Code is locked — this account is used in journal entries.' : '';

  document.getElementById('editName').value = acc.name;
  document.getElementById('editType').value = acc.type;

  const modal = document.getElementById('editAccountModal');
  modal.style.display = 'flex';
  (usedInEntries ? document.getElementById('editName') : codeInput).focus();
}

function closeEditModal() {
  document.getElementById('editAccountModal').style.display = 'none';
  _editOriginalCode = null;
  document.getElementById('editCode').disabled = false;
}

function handleSaveEdit() {
  if (!_editOriginalCode) return;

  const newCode = document.getElementById('editCode').disabled
    ? _editOriginalCode
    : document.getElementById('editCode').value.trim();
  const newName = document.getElementById('editName').value.trim();
  const newType = document.getElementById('editType').value;

  if (!newCode) { showToast('Account code is required.', 'error'); return; }
  if (!newName) { showToast('Account name is required.', 'error'); return; }

  // Check duplicate (only if code actually changed)
  if (newCode !== _editOriginalCode && STATE.accounts.find(a => a.code === newCode)) {
    showToast(`Account code "${newCode}" already exists.`, 'error');
    return;
  }

  const acc = STATE.accounts.find(a => a.code === _editOriginalCode);
  if (!acc) return;

  const oldCode = acc.code;
  acc.code = newCode;
  acc.name = newName;
  acc.type = newType;

  // If code changed, also sync all journal entry lines that reference the old code
  if (newCode !== oldCode) {
    STATE.entries.forEach(entry => {
      entry.lines.forEach(line => {
        if (line.accountCode === oldCode) {
          line.accountCode = newCode;
          line.accountName = newName;
        }
      });
    });
    saveEntries();
  }

  // Re-sort accounts
  STATE.accounts.sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }));
  saveAccounts();

  renderCoATable(document.getElementById('coaSearch').value.trim());
  refreshJournalDropdowns();
  closeEditModal();
  showToast(`Account "${newCode} — ${newName}" updated.`, 'success');
}

function renderCoATable(filter = '') {
  const tbody = document.getElementById('coaTableBody');
  const q     = filter.toLowerCase();
  const list  = filter
    ? STATE.accounts.filter(a =>
        a.code.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q) ||
        a.type.toLowerCase().includes(q))
    : STATE.accounts;

  if (list.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="4">${
      filter ? 'No accounts match your search.' : 'No accounts found. Add one above.'
    }</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(a => `
    <tr>
      <td><code style="font-size:12px;background:var(--bg-secondary);padding:2px 6px;border-radius:4px">${escHtml(a.code)}</code></td>
      <td>${escHtml(a.name)}</td>
      <td><span class="badge badge-${escHtml(a.type)}">${escHtml(a.type)}</span></td>
      <td style="text-align:center;white-space:nowrap;display:flex;gap:4px;justify-content:center">
        <button class="btn-icon btn-icon--edit" data-edit-code="${escHtml(a.code)}" title="Edit account">✎</button>
        <button class="btn-icon" data-delete-code="${escHtml(a.code)}" title="Delete account">✕</button>
      </td>
    </tr>`).join('');
}

function exportCoaCSV() {
  const headers = ['Account Code', 'Account Name', 'Account Type'];
  const rows    = STATE.accounts.map(a => [a.code, a.name, a.type]);
  downloadCSV(headers, rows, 'chart_of_accounts.csv');
}

// =============================================================
// 9. JOURNAL ENTRIES
// =============================================================
let lineCount = 0;

function initJournal() {
  const today_date = today();
  document.getElementById('jeDate').value   = today_date;
  document.getElementById('jeNumber').value = `JE-${String(STATE.nextEntryId).padStart(4, '0')}`;

  document.getElementById('addLineBtn').addEventListener('click', addJournalLine);
  document.getElementById('saveEntryBtn').addEventListener('click', saveJournalEntry);
  document.getElementById('resetEntryBtn').addEventListener('click', resetJournalForm);
  document.getElementById('exportJournalBtn').addEventListener('click', exportJournalCSV);

  // Event delegation for lines container
  const linesEl = document.getElementById('journalLines');
  linesEl.addEventListener('change', e => {
    if (e.target.classList.contains('je-account-select')) {
      const row  = e.target.closest('.journal-line');
      const code = e.target.value;
      const acc  = STATE.accounts.find(a => a.code === code);
      row.querySelector('.account-name-filled').textContent = acc ? acc.name : '';
    }
    updateRunningTotals();
  });

  linesEl.addEventListener('input', e => {
    if (e.target.classList.contains('je-debit')) {
      const row = e.target.closest('.journal-line');
      if (e.target.value) row.querySelector('.je-credit').value = '';
      updateRunningTotals();
    }
    if (e.target.classList.contains('je-credit')) {
      const row = e.target.closest('.journal-line');
      if (e.target.value) row.querySelector('.je-debit').value = '';
      updateRunningTotals();
    }
  });

  linesEl.addEventListener('click', e => {
    const btn = e.target.closest('[data-remove-line]');
    if (btn) {
      const lines = document.querySelectorAll('.journal-line');
      if (lines.length <= 1) {
        showToast('An entry must have at least one line.', 'error');
        return;
      }
      btn.closest('.journal-line').remove();
      updateRunningTotals();
    }
  });

  // Add 2 lines by default
  addJournalLine();
  addJournalLine();
}

function buildAccountOptions(selectedCode = '') {
  const sorted = [...STATE.accounts].sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }));
  let opts = '<option value="">— Select account —</option>';
  ACCOUNT_TYPES.forEach(type => {
    const group = sorted.filter(a => a.type === type);
    if (group.length === 0) return;
    opts += `<optgroup label="${type}">`;
    group.forEach(a => {
      const sel = a.code === selectedCode ? ' selected' : '';
      opts += `<option value="${escHtml(a.code)}"${sel}>${escHtml(a.code)} — ${escHtml(a.name)}</option>`;
    });
    opts += '</optgroup>';
  });
  return opts;
}

function addJournalLine(accountCode = '', debit = '', credit = '') {
  lineCount++;
  const id  = `line-${lineCount}`;
  const div = document.createElement('div');
  div.className = 'journal-line';
  div.dataset.lineId = id;

  const acc = STATE.accounts.find(a => a.code === accountCode);

  div.innerHTML = `
    <div class="account-select-wrap">
      <select class="je-account-select" id="${id}-acc">${buildAccountOptions(accountCode)}</select>
      <span class="account-name-filled">${acc ? escHtml(acc.name) : ''}</span>
    </div>
    <input type="number" class="je-debit"  step="0.01" min="0" placeholder="0.00" value="${debit || ''}" />
    <input type="number" class="je-credit" step="0.01" min="0" placeholder="0.00" value="${credit || ''}" />
    <button class="btn-icon" data-remove-line="${id}" title="Remove line">✕</button>
  `;
  document.getElementById('journalLines').appendChild(div);
  updateRunningTotals();
}

function refreshJournalDropdowns() {
  document.querySelectorAll('.je-account-select').forEach(sel => {
    const current = sel.value;
    sel.innerHTML = buildAccountOptions(current);
  });
}

function updateRunningTotals() {
  let totalDebit = 0, totalCredit = 0;
  document.querySelectorAll('.journal-line').forEach(row => {
    totalDebit  += parseNum(row.querySelector('.je-debit').value);
    totalCredit += parseNum(row.querySelector('.je-credit').value);
  });

  document.getElementById('totalDebit').textContent  = fmt(totalDebit);
  document.getElementById('totalCredit').textContent = fmt(totalCredit);

  const balanced = Math.abs(totalDebit - totalCredit) < 0.001;
  const indicator = document.getElementById('balanceIndicator');
  indicator.textContent = balanced ? '✓ Balanced' : '✕ Unbalanced';
  indicator.className   = `balance-indicator ${balanced ? 'balanced' : 'unbalanced'}`;
}

function saveJournalEntry() {
  const date        = document.getElementById('jeDate').value;
  const description = document.getElementById('jeDescription').value.trim();

  if (!date) { showToast('Please select a date.', 'error'); return; }

  const lineEls = document.querySelectorAll('.journal-line');
  if (lineEls.length < 2) {
    showToast('A journal entry requires at least 2 lines.', 'error'); return;
  }

  const lines = [];
  let totalDebit = 0, totalCredit = 0;
  let valid = true;

  lineEls.forEach(row => {
    const code   = row.querySelector('.je-account-select').value;
    const debit  = parseNum(row.querySelector('.je-debit').value);
    const credit = parseNum(row.querySelector('.je-credit').value);

    if (!code) {
      showToast('All lines must have an account selected.', 'error');
      valid = false;
    }
    if (debit === 0 && credit === 0) {
      showToast('Each line must have a non-zero debit or credit amount.', 'error');
      valid = false;
    }
    if (debit < 0 || credit < 0) {
      showToast('Amounts must be positive numbers.', 'error');
      valid = false;
    }

    const acc = STATE.accounts.find(a => a.code === code);
    lines.push({ accountCode: code, accountName: acc ? acc.name : code, debit, credit });
    totalDebit  += debit;
    totalCredit += credit;
  });

  if (!valid) return;

  if (Math.abs(totalDebit - totalCredit) >= 0.001) {
    showToast(`Entry is unbalanced. Debit: ${fmt(totalDebit)}, Credit: ${fmt(totalCredit)}.`, 'error');
    return;
  }

  const entry = {
    id:          STATE.nextEntryId,
    entryNumber: STATE.nextEntryId,
    date,
    description: description || `Journal Entry #${STATE.nextEntryId}`,
    lines,
    totalAmount: totalDebit,
  };

  STATE.entries.push(entry);
  STATE.nextEntryId++;
  saveEntries();

  resetJournalForm();
  renderPastEntries();
  showToast(`Entry JE-${String(entry.entryNumber).padStart(4, '0')} posted successfully.`, 'success');
}

function resetJournalForm() {
  document.getElementById('jeDate').value        = today();
  document.getElementById('jeDescription').value = '';
  document.getElementById('jeNumber').value      = `JE-${String(STATE.nextEntryId).padStart(4, '0')}`;
  document.getElementById('journalLines').innerHTML = '';
  lineCount = 0;
  addJournalLine();
  addJournalLine();
  updateRunningTotals();
}

function renderPastEntries() {
  const container = document.getElementById('pastEntries');
  if (STATE.entries.length === 0) {
    container.innerHTML = '<div class="empty-state">No journal entries posted yet.</div>';
    return;
  }

  // Render newest first
  const sorted = [...STATE.entries].sort((a, b) => b.id - a.id);
  container.innerHTML = sorted.map(entry => `
    <div class="entry-card" id="entry-card-${entry.id}">
      <div class="entry-card-header" onclick="toggleEntryCard(${entry.id})">
        <span class="entry-badge">JE-${String(entry.entryNumber).padStart(4, '0')}</span>
        <div class="entry-meta">
          <div>${escHtml(entry.description)}</div>
          <div class="entry-meta-date">${entry.date}</div>
        </div>
        <span class="entry-amount">${fmt(entry.totalAmount)}</span>
        <span class="entry-toggle">▾</span>
      </div>
      <div class="entry-card-body">
        <table>
          <thead>
            <tr>
              <th>Account Code</th>
              <th>Account Name</th>
              <th class="num-col">Debit</th>
              <th class="num-col">Credit</th>
            </tr>
          </thead>
          <tbody>
            ${entry.lines.map(l => `
              <tr>
                <td><code style="font-size:12px;background:var(--bg-secondary);padding:2px 6px;border-radius:4px">${escHtml(l.accountCode)}</code></td>
                <td>${escHtml(l.accountName)}</td>
                <td class="num">${l.debit  > 0 ? fmt(l.debit)  : '—'}</td>
                <td class="num">${l.credit > 0 ? fmt(l.credit) : '—'}</td>
              </tr>`).join('')}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="2" style="text-align:left">Total</td>
              <td>${fmt(entry.totalAmount)}</td>
              <td>${fmt(entry.totalAmount)}</td>
            </tr>
          </tfoot>
        </table>
        <div class="entry-card-footer">
          <button class="btn btn-danger" onclick="deleteEntry(${entry.id})">Delete Entry</button>
        </div>
      </div>
    </div>`).join('');
}

function toggleEntryCard(id) {
  const card = document.getElementById(`entry-card-${id}`);
  if (card) card.classList.toggle('open');
}

function deleteEntry(id) {
  if (!confirm('Delete this journal entry? This cannot be undone.')) return;
  STATE.entries = STATE.entries.filter(e => e.id !== id);
  saveEntries();
  renderPastEntries();
  showToast('Journal entry deleted.', 'info');
}

function exportJournalCSV() {
  if (STATE.entries.length === 0) {
    showToast('No journal entries to export.', 'info'); return;
  }
  const headers = ['Entry #', 'Date', 'Description', 'Account Code', 'Account Name', 'Debit', 'Credit'];
  const rows = [];
  STATE.entries.forEach(e => {
    e.lines.forEach(l => {
      rows.push([
        `JE-${String(e.entryNumber).padStart(4, '0')}`,
        e.date, e.description, l.accountCode, l.accountName,
        l.debit > 0 ? l.debit.toFixed(2) : '',
        l.credit > 0 ? l.credit.toFixed(2) : '',
      ]);
    });
  });
  downloadCSV(headers, rows, 'journal_entries.csv');
}

// =============================================================
// 10. TRIAL BALANCE
// =============================================================
function computeTrialBalance() {
  const map = new Map();

  // Initialize from accounts
  STATE.accounts.forEach(a => {
    map.set(a.code, { code: a.code, name: a.name, type: a.type, totalDebit: 0, totalCredit: 0 });
  });

  // Aggregate from entries
  STATE.entries.forEach(e => {
    e.lines.forEach(l => {
      if (!map.has(l.accountCode)) {
        map.set(l.accountCode, { code: l.accountCode, name: l.accountName, type: 'Unknown', totalDebit: 0, totalCredit: 0 });
      }
      const rec = map.get(l.accountCode);
      rec.totalDebit  += l.debit;
      rec.totalCredit += l.credit;
    });
  });

  // Filter to only accounts with activity
  const active = [...map.values()].filter(r => r.totalDebit > 0 || r.totalCredit > 0);

  // Compute balance (sign-normalized)
  active.forEach(r => {
    if (CREDIT_NORMAL.has(r.type)) {
      r.balance = r.totalCredit - r.totalDebit;
    } else {
      r.balance = r.totalDebit - r.totalCredit;
    }
  });

  // Sort by code
  active.sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }));
  return active;
}

function renderTrialBalance() {
  const data   = computeTrialBalance();
  const tbody  = document.getElementById('tbTableBody');
  const tfoot  = document.getElementById('tbTableFoot');

  if (data.length === 0) {
    tbody.innerHTML = '<tr class="empty-row"><td colspan="6">No data. Post journal entries first.</td></tr>';
    tfoot.innerHTML = '';
    return;
  }

  let grandDebit = 0, grandCredit = 0;

  tbody.innerHTML = data.map(r => {
    grandDebit  += r.totalDebit;
    grandCredit += r.totalCredit;
    const balClass = r.balance > 0 ? 'balance-positive' : r.balance < 0 ? 'balance-negative' : 'balance-zero';
    return `<tr>
      <td><code style="font-size:12px;background:var(--bg-secondary);padding:2px 6px;border-radius:4px">${escHtml(r.code)}</code></td>
      <td>${escHtml(r.name)}</td>
      <td><span class="badge badge-${escHtml(r.type)}">${escHtml(r.type)}</span></td>
      <td class="num">${r.totalDebit  > 0 ? fmt(r.totalDebit)  : '—'}</td>
      <td class="num">${r.totalCredit > 0 ? fmt(r.totalCredit) : '—'}</td>
      <td class="num ${balClass}">${fmt(r.balance)}</td>
    </tr>`;
  }).join('');

  const balanced = Math.abs(grandDebit - grandCredit) < 0.001;
  tfoot.innerHTML = `<tr>
    <td colspan="3">Grand Total</td>
    <td style="color:${balanced ? 'var(--success)' : 'var(--danger)'}">${fmt(grandDebit)}</td>
    <td style="color:${balanced ? 'var(--success)' : 'var(--danger)'}">${fmt(grandCredit)}</td>
    <td></td>
  </tr>`;
}

function exportTbCSV() {
  const data = computeTrialBalance();
  if (data.length === 0) { showToast('No trial balance data to export.', 'info'); return; }
  const headers = ['Account Code', 'Account Name', 'Type', 'Total Debit', 'Total Credit', 'Balance'];
  const rows    = data.map(r => [r.code, r.name, r.type, fmt(r.totalDebit), fmt(r.totalCredit), fmt(r.balance)]);
  downloadCSV(headers, rows, 'trial_balance.csv');
}

// =============================================================
// 11. FINANCIAL STATEMENTS
// =============================================================
function computeFinancialStatements() {
  const tb = computeTrialBalance();

  const revenues  = tb.filter(r => r.type === 'Revenue');
  const expenses  = tb.filter(r => r.type === 'Expense');
  const assets    = tb.filter(r => r.type === 'Asset');
  const liabilities = tb.filter(r => r.type === 'Liability');
  const equity    = tb.filter(r => r.type === 'Equity');

  const totalRevenue  = revenues.reduce((s, r) => s + r.balance, 0);
  const totalExpenses = expenses.reduce((s, r) => s + r.balance, 0);
  const netProfit     = totalRevenue - totalExpenses;

  const totalAssets      = assets.reduce((s, r) => s + r.balance, 0);
  const totalLiabilities = liabilities.reduce((s, r) => s + r.balance, 0);
  const totalEquity      = equity.reduce((s, r) => s + r.balance, 0);
  const totalLE          = totalLiabilities + totalEquity + netProfit;

  return { revenues, expenses, assets, liabilities, equity, totalRevenue, totalExpenses, netProfit, totalAssets, totalLiabilities, totalEquity, totalLE };
}

function renderFinancialStatements() {
  const fs = computeFinancialStatements();
  renderIncomeStatement(fs);
  renderBalanceSheet(fs);
}

function renderIncomeStatement(fs) {
  const el = document.getElementById('incomeStatement');
  if (fs.revenues.length === 0 && fs.expenses.length === 0) {
    el.innerHTML = '<div class="empty-state">No revenue or expense accounts with activity.</div>';
    return;
  }

  const profitClass = fs.netProfit >= 0 ? 'net-profit-positive' : 'net-profit-negative';

  el.innerHTML = `
    <div class="stmt-section-label">Revenues</div>
    ${fs.revenues.length === 0 ? '<div style="color:var(--text-muted);font-size:13px;padding:6px 0">No revenue accounts.</div>' :
      fs.revenues.map(r => `
        <div class="stmt-row">
          <span class="stmt-account-name">${escHtml(r.name)}</span>
          <span class="stmt-amount">${fmt(r.balance)}</span>
        </div>`).join('')}
    <div class="stmt-subtotal">
      <span>Total Revenues</span>
      <span>${fmt(fs.totalRevenue)}</span>
    </div>

    <div class="stmt-section-label">Expenses</div>
    ${fs.expenses.length === 0 ? '<div style="color:var(--text-muted);font-size:13px;padding:6px 0">No expense accounts.</div>' :
      fs.expenses.map(r => `
        <div class="stmt-row">
          <span class="stmt-account-name">${escHtml(r.name)}</span>
          <span class="stmt-amount">${fmt(r.balance)}</span>
        </div>`).join('')}
    <div class="stmt-subtotal">
      <span>Total Expenses</span>
      <span>${fmt(fs.totalExpenses)}</span>
    </div>

    <div class="stmt-total ${profitClass}">
      <span>Net ${fs.netProfit >= 0 ? 'Profit' : 'Loss'}</span>
      <span class="stmt-total-amount">${fmt(Math.abs(fs.netProfit))}</span>
    </div>
  `;
}

function renderBalanceSheet(fs) {
  const el = document.getElementById('balanceSheet');
  if (fs.assets.length === 0 && fs.liabilities.length === 0 && fs.equity.length === 0) {
    el.innerHTML = '<div class="empty-state">No asset, liability or equity accounts with activity.</div>';
    return;
  }

  const totalE    = fs.totalEquity + fs.netProfit;
  const balanced  = Math.abs(fs.totalAssets - (fs.totalLiabilities + totalE)) < 0.01;
  const eqClass   = balanced ? 'balanced' : 'unbalanced';
  const eqText    = balanced ? '✓ Assets = Liabilities + Equity' : '✕ Accounting equation does not balance';

  el.innerHTML = `
    <div class="stmt-section-label">Assets</div>
    ${fs.assets.length === 0 ? '<div style="color:var(--text-muted);font-size:13px;padding:6px 0">No asset accounts.</div>' :
      fs.assets.map(r => `
        <div class="stmt-row">
          <span class="stmt-account-name">${escHtml(r.name)}</span>
          <span class="stmt-amount">${fmt(r.balance)}</span>
        </div>`).join('')}
    <div class="stmt-total">
      <span>Total Assets</span>
      <span>${fmt(fs.totalAssets)}</span>
    </div>

    <div class="stmt-section-label">Liabilities</div>
    ${fs.liabilities.length === 0 ? '<div style="color:var(--text-muted);font-size:13px;padding:6px 0">No liability accounts.</div>' :
      fs.liabilities.map(r => `
        <div class="stmt-row">
          <span class="stmt-account-name">${escHtml(r.name)}</span>
          <span class="stmt-amount">${fmt(r.balance)}</span>
        </div>`).join('')}
    <div class="stmt-subtotal">
      <span>Total Liabilities</span>
      <span>${fmt(fs.totalLiabilities)}</span>
    </div>

    <div class="stmt-section-label">Equity</div>
    ${fs.equity.map(r => `
      <div class="stmt-row">
        <span class="stmt-account-name">${escHtml(r.name)}</span>
        <span class="stmt-amount">${fmt(r.balance)}</span>
      </div>`).join('')}
    <div class="stmt-row">
      <span class="stmt-account-name" style="font-style:italic">Net ${fs.netProfit >= 0 ? 'Profit' : 'Loss'} (Current Period)</span>
      <span class="stmt-amount ${fs.netProfit >= 0 ? 'balance-positive' : 'balance-negative'}">${fmt(fs.netProfit)}</span>
    </div>
    <div class="stmt-subtotal">
      <span>Total Equity</span>
      <span>${fmt(totalE)}</span>
    </div>

    <div class="stmt-total">
      <span>Total Liabilities + Equity</span>
      <span>${fmt(fs.totalLiabilities + totalE)}</span>
    </div>

    <div class="stmt-equation ${eqClass}">${eqText}</div>
  `;
}

function exportFsCSV() {
  const fs = computeFinancialStatements();
  const rows = [];
  rows.push(['Section', 'Account Name', 'Amount']);
  fs.revenues.forEach(r =>  rows.push(['Revenue',   r.name, r.balance.toFixed(2)]));
  rows.push(['', 'Total Revenue', fs.totalRevenue.toFixed(2)]);
  fs.expenses.forEach(r =>  rows.push(['Expense',   r.name, r.balance.toFixed(2)]));
  rows.push(['', 'Total Expenses', fs.totalExpenses.toFixed(2)]);
  rows.push(['', 'Net Profit / Loss', fs.netProfit.toFixed(2)]);
  rows.push(['', '', '']);
  fs.assets.forEach(r =>      rows.push(['Asset',     r.name, r.balance.toFixed(2)]));
  rows.push(['', 'Total Assets', fs.totalAssets.toFixed(2)]);
  fs.liabilities.forEach(r => rows.push(['Liability', r.name, r.balance.toFixed(2)]));
  rows.push(['', 'Total Liabilities', fs.totalLiabilities.toFixed(2)]);
  fs.equity.forEach(r =>      rows.push(['Equity',    r.name, r.balance.toFixed(2)]));
  rows.push(['Equity', 'Net Profit (Current Period)', fs.netProfit.toFixed(2)]);
  rows.push(['', 'Total Equity', (fs.totalEquity + fs.netProfit).toFixed(2)]);

  downloadCSV(['Section', 'Account Name', 'Amount'], rows, 'financial_statements.csv');
}

// =============================================================
// 12. PAGE RENDER REGISTRY
// =============================================================
PAGE_RENDERS['page-coa']           = () => renderCoATable(document.getElementById('coaSearch').value.trim());
PAGE_RENDERS['page-journal']       = () => {
  document.getElementById('jeNumber').value = `JE-${String(STATE.nextEntryId).padStart(4, '0')}`;
  refreshJournalDropdowns();
  renderPastEntries();
};
PAGE_RENDERS['page-trial-balance'] = renderTrialBalance;
PAGE_RENDERS['page-financial']     = renderFinancialStatements;

// =============================================================
// 13. EXPORT BUTTONS WIRING (done after DOM ready)
// =============================================================
function wireFsExportBtn() {
  document.getElementById('exportTbBtn').addEventListener('click', exportTbCSV);
  document.getElementById('exportFsBtn').addEventListener('click', exportFsCSV);
}

// =============================================================
// 14. INIT
// =============================================================
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  initDarkMode();
  initNavigation();
  initCoA();
  initJournal();
  wireFsExportBtn();

  renderCoATable();
  renderPastEntries();

  navigateTo('page-coa');
});
