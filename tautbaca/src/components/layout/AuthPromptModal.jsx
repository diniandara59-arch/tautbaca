import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookHeart, Sparkles } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { useApp } from '../../context/AppContext';

export default function AuthPromptModal() {
  const { authModal, closeAuthModal, login } = useApp();
  const navigate = useNavigate();

  const handleGoLogin = () => {
    closeAuthModal();
    navigate('/login');
  };

  const handleGoRegister = () => {
    closeAuthModal();
    navigate('/register');
  };

  const handleDemoLogin = () => {
    login({ email: 'rania@tautbaca.id', name: 'Rania Kartika' });
  };

  return (
    <Modal
      open={authModal.open}
      onClose={closeAuthModal}
      maxWidth="max-w-md"
      title="Bergabung ke Ruang Baca"
      subtitle="Aksi ini memerlukan akun TautBaca"
    >
      <div className="space-y-5">
        <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-orange-50 border border-orange-200">
          <div className="w-10 h-10 rounded-xl bg-orange-500 text-cream-50 inline-flex items-center justify-center shrink-0">
            <BookHeart className="w-5 h-5" />
          </div>
          <p className="text-sm text-brown-800 leading-relaxed">
            {authModal.reason ||
              'Masuk untuk menyukai postingan, berdiskusi, mencari teman baca, menyimpan koleksi, dan menjaga shared streak.'}
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <Button variant="primary" size="lg" fullWidth onClick={handleGoLogin}>
            Masuk ke Akun
          </Button>
          <Button variant="outline" size="lg" fullWidth onClick={handleGoRegister}>
            Daftar Gratis
          </Button>
          <Button
            variant="ghost"
            size="md"
            fullWidth
            leftIcon={<Sparkles className="w-4 h-4 text-orange-500" />}
            onClick={handleDemoLogin}
          >
            Masuk Cepat sebagai Demo (Rania)
          </Button>
        </div>
      </div>
    </Modal>
  );
}
