import { useState } from 'react';
import { CartItem, PaymentMethod } from '@/app/types/product';
import { ArrowLeft, CreditCard, Smartphone, Banknote, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ConfettiEffect } from '@/app/components/ConfettiEffect';

interface CheckoutProps {
  items: CartItem[];
  total: number;
  onBack: () => void;
  onComplete: () => void;
}

export function Checkout({ items, total, onBack, onComplete }: CheckoutProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [installments, setInstallments] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handlePayment = () => {
    if (!paymentMethod) return;
    
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
      setTimeout(() => {
        onComplete();
      }, 2500);
    }, 2000);
  };

  if (isComplete) {
    return (
      <motion.div 
        className="fixed inset-0 bg-white z-50 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <ConfettiEffect />
        <motion.div 
          className="text-center p-8"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 15 }}
        >
          <motion.div 
            className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center" 
            style={{ backgroundColor: '#E2F3FD' }}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 300 }}
            >
              <Check className="w-12 h-12" style={{ color: '#304F6D' }} />
            </motion.div>
          </motion.div>
          <motion.h2 
            className="text-2xl mb-2" 
            style={{ color: '#304F6D' }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Pagamento Confirmado!
          </motion.h2>
          <motion.p 
            className="text-gray-600"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Obrigado pela sua compra
          </motion.p>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="fixed inset-0 bg-white z-50 overflow-y-auto"
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
    >
      <div className="max-w-2xl mx-auto p-4 md:p-6">
        {/* Header */}
        <motion.div 
          className="flex items-center gap-4 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.button 
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg"
            whileHover={{ scale: 1.1, x: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-6 h-6" style={{ color: '#304F6D' }} />
          </motion.button>
          <h1 className="text-2xl" style={{ color: '#304F6D' }}>Finalizar Compra</h1>
        </motion.div>

        {/* Resumo do Pedido */}
        <motion.div 
          className="bg-gray-50 rounded-lg p-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="font-medium mb-3" style={{ color: '#304F6D' }}>Resumo do Pedido</h3>
          <div className="space-y-2 mb-4">
            {items.map((item, index) => (
              <motion.div 
                key={item.id} 
                className="flex justify-between text-sm"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
              >
                <span className="text-gray-600">
                  {item.quantity}x {item.name}
                </span>
                <span style={{ color: '#304F6D' }}>
                  R$ {(item.price * item.quantity).toFixed(2)}
                </span>
              </motion.div>
            ))}
          </div>
          <motion.div 
            className="border-t border-gray-300 pt-3 flex justify-between items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <span className="text-lg">Total:</span>
            <motion.span 
              className="text-2xl font-semibold" 
              style={{ color: '#304F6D' }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
            >
              R$ {total.toFixed(2)}
            </motion.span>
          </motion.div>
        </motion.div>

        {/* Métodos de Pagamento */}
        <motion.div 
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="font-medium mb-4" style={{ color: '#304F6D' }}>Forma de Pagamento</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* PIX */}
            <motion.button
              onClick={() => setPaymentMethod('pix')}
              className={`p-4 rounded-lg border-2 transition-all ${
                paymentMethod === 'pix' 
                  ? 'border-current shadow-md' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              style={{ 
                borderColor: paymentMethod === 'pix' ? '#E07D54' : undefined,
                backgroundColor: paymentMethod === 'pix' ? '#FFF5F2' : 'white'
              }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <motion.div
                animate={paymentMethod === 'pix' ? { rotate: [0, -10, 10, 0] } : {}}
                transition={{ duration: 0.5 }}
              >
                <Smartphone className="w-8 h-8 mx-auto mb-2" style={{ color: '#E07D54' }} />
              </motion.div>
              <div className="font-medium" style={{ color: '#304F6D' }}>PIX</div>
              <div className="text-xs text-gray-500 mt-1">Aprovação imediata</div>
            </motion.button>

            {/* Débito */}
            <motion.button
              onClick={() => setPaymentMethod('debito')}
              className={`p-4 rounded-lg border-2 transition-all ${
                paymentMethod === 'debito' 
                  ? 'border-current shadow-md' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              style={{ 
                borderColor: paymentMethod === 'debito' ? '#E07D54' : undefined,
                backgroundColor: paymentMethod === 'debito' ? '#FFF5F2' : 'white'
              }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <motion.div
                animate={paymentMethod === 'debito' ? { rotate: [0, -10, 10, 0] } : {}}
                transition={{ duration: 0.5 }}
              >
                <Banknote className="w-8 h-8 mx-auto mb-2" style={{ color: '#E07D54' }} />
              </motion.div>
              <div className="font-medium" style={{ color: '#304F6D' }}>Débito</div>
              <div className="text-xs text-gray-500 mt-1">À vista</div>
            </motion.button>

            {/* Crédito */}
            <motion.button
              onClick={() => setPaymentMethod('credito')}
              className={`p-4 rounded-lg border-2 transition-all ${
                paymentMethod === 'credito' 
                  ? 'border-current shadow-md' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              style={{ 
                borderColor: paymentMethod === 'credito' ? '#E07D54' : undefined,
                backgroundColor: paymentMethod === 'credito' ? '#FFF5F2' : 'white'
              }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <motion.div
                animate={paymentMethod === 'credito' ? { rotate: [0, -10, 10, 0] } : {}}
                transition={{ duration: 0.5 }}
              >
                <CreditCard className="w-8 h-8 mx-auto mb-2" style={{ color: '#E07D54' }} />
              </motion.div>
              <div className="font-medium" style={{ color: '#304F6D' }}>Crédito</div>
              <div className="text-xs text-gray-500 mt-1">Parcelamento</div>
            </motion.button>
          </div>
        </motion.div>

        {/* Parcelamento - Apenas para Crédito */}
        <AnimatePresence>
          {paymentMethod === 'credito' && (
            <motion.div 
              className="mb-6 p-4 rounded-lg" 
              style={{ backgroundColor: '#E2F3FD' }}
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.3 }}
            >
              <label className="block mb-2" style={{ color: '#304F6D' }}>
                Número de Parcelas
              </label>
              <motion.select
                value={installments}
                onChange={(e) => setInstallments(Number(e.target.value))}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2"
                style={{ color: '#304F6D' }}
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => (
                  <option key={n} value={n}>
                    {n}x de R$ {(total / n).toFixed(2)} {n === 1 ? '(à vista)' : ''}
                  </option>
                ))}
              </motion.select>
            </motion.div>
          )}
        </AnimatePresence>

        {/* QR Code PIX */}
        <AnimatePresence>
          {paymentMethod === 'pix' && (
            <motion.div 
              className="mb-6 p-6 rounded-lg text-center" 
              style={{ backgroundColor: '#E2F3FD' }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="w-48 h-48 mx-auto mb-4 bg-white rounded-lg flex items-center justify-center"
                initial={{ rotate: -180, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 100 }}
              >
                <div className="text-xs text-gray-400">
                  [QR Code PIX]
                </div>
              </motion.div>
              <motion.p 
                className="text-sm text-gray-600 mb-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Escaneie o QR Code com o app do seu banco
              </motion.p>
              <motion.div 
                className="text-xs font-mono bg-white p-2 rounded break-all" 
                style={{ color: '#304F6D' }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                00020126580014br.gov.bcb.pix...
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Botão de Confirmação */}
        <motion.button
          onClick={handlePayment}
          disabled={!paymentMethod || isProcessing}
          className="w-full py-4 rounded-lg text-white text-lg transition-opacity disabled:opacity-50"
          style={{ backgroundColor: '#E07D54' }}
          whileHover={!paymentMethod || isProcessing ? {} : { scale: 1.02 }}
          whileTap={!paymentMethod || isProcessing ? {} : { scale: 0.98 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {isProcessing ? (
            <motion.span
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              Processando...
            </motion.span>
          ) : (
            'Confirmar Pagamento'
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}