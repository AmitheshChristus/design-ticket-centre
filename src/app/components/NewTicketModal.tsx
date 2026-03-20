import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Bug, HelpCircle, Sparkles, AlertTriangle, Zap, X, Upload, Loader2, Check } from 'lucide-react';
import { TicketCategory } from '../lib/mock-data';

interface NewTicketModalProps {
  open: boolean;
  onClose: () => void;
}

const categories: { value: TicketCategory; icon: any; label: string; description: string }[] = [
  { value: 'Bug Fix', icon: Bug, label: 'Bug Fix', description: 'Report a defect or error' },
  { value: 'Support Query', icon: HelpCircle, label: 'Support Query', description: 'Ask for help or guidance' },
  { value: 'Ask for Feature', icon: Sparkles, label: 'Ask for Feature', description: 'Request new functionality' },
  { value: 'Incident', icon: AlertTriangle, label: 'Incident', description: 'Report production issue' },
  { value: 'Enhancement', icon: Zap, label: 'Enhancement', description: 'Suggest improvement' },
];

export function NewTicketModal({ open, onClose }: NewTicketModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<TicketCategory | null>(null);
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [attachments, setAttachments] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachments([...attachments, ...Array.from(e.target.files)]);
    }
  };

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSuccess(true);
    
    // Reset after showing success
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(false);
      setSelectedCategory(null);
      setSubject('');
      setDescription('');
      setAttachments([]);
      onClose();
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-[640px] max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-xl font-semibold text-[#0a0a0a]">New Ticket</DialogTitle>
              <div className="mt-1">
                <span className="inline-flex items-center px-2 py-1 rounded-md bg-[#f9f9f9] text-xs text-[#737373]">
                  Acme Corp
                </span>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="mt-6 space-y-6">
          {/* Category Selector */}
          <div>
            <label className="block text-sm font-medium text-[#0a0a0a] mb-3">
              Category <span className="text-[#dc2626]">*</span>
            </label>
            <div className="grid grid-cols-5 gap-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = selectedCategory === cat.value;
                return (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-lg border transition-all ${
                      isSelected
                        ? 'border-[#ba2926] bg-[#fff3f0]'
                        : 'border-[#e5e5e5] bg-[#f9f9f9] hover:bg-[#f2f2f2]'
                    }`}
                  >
                    <Icon size={20} className={isSelected ? 'text-[#ba2926]' : 'text-[#737373]'} />
                    <span className={`text-xs text-center font-medium ${isSelected ? 'text-[#ba2926]' : 'text-[#0a0a0a]'}`}>
                      {cat.label}
                    </span>
                  </button>
                );
              })}
            </div>
            {selectedCategory && (
              <p className="mt-2 text-xs text-[#737373]">
                {categories.find(c => c.value === selectedCategory)?.description}
              </p>
            )}
          </div>

          {/* Form Fields (shown after category selected) */}
          {selectedCategory && (
            <>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-[#0a0a0a] mb-2">
                  Subject <span className="text-[#dc2626]">*</span>
                </label>
                <Input
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brief description of the issue"
                  className="w-full border-[#e5e5e5] focus:border-[#ba2926] focus:ring-[#ba2926]"
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-[#0a0a0a] mb-2">
                  Description <span className="text-[#dc2626]">*</span>
                </label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide detailed information about your request..."
                  className="w-full min-h-[120px] border-[#e5e5e5] focus:border-[#ba2926] focus:ring-[#ba2926] resize-y"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0a0a0a] mb-2">
                  Attachments
                </label>
                <div className="border-2 border-dashed border-[#e5e5e5] rounded-lg p-6 text-center hover:border-[#ba2926] transition-colors">
                  <Upload className="mx-auto h-8 w-8 text-[#737373] mb-2" />
                  <p className="text-sm text-[#737373] mb-2">Drag and drop files here, or</p>
                  <label htmlFor="file-upload">
                    <span className="text-sm text-[#ba2926] hover:text-[#9a211e] cursor-pointer font-medium">
                      Browse files
                    </span>
                    <input
                      id="file-upload"
                      type="file"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
                {attachments.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {attachments.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-[#f9f9f9] rounded-md">
                        <span className="text-sm text-[#0a0a0a] truncate">{file.name}</span>
                        <button
                          onClick={() => removeAttachment(index)}
                          className="text-[#737373] hover:text-[#dc2626]"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-[#e5e5e5]">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs text-[#737373]">
              Creation time: Auto · Source: In-App · Account: Acme Corp
            </p>
          </div>
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
              className="border-[#e5e5e5] hover:bg-[#f2f2f2]"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!selectedCategory || !subject || !description || isSubmitting}
              className="bg-[#ba2926] hover:bg-[#9a211e] text-white"
            >
              {isSubmitting ? (
                <>
                  {isSuccess ? (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      Ticket Created
                    </>
                  ) : (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  )}
                </>
              ) : (
                'Submit Ticket'
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
